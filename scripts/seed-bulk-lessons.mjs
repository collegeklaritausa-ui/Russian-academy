#!/usr/bin/env node

/**
 * Database Seeding Script
 * Seeds generated lessons into the database
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seedLessonsToDatabase(lessonsData) {
  console.log(`💾 Preparing to seed ${lessonsData.length} lessons into database...`);

  try {
    // Dynamically import the database module
    const { getDb } = await import('../server/db.ts');
    const { lessons, vocabulary, exercises, exerciseQuestions } = await import(
      '../drizzle/schema.ts'
    );

    const db = await getDb();
    if (!db) {
      throw new Error('Database connection failed');
    }

    let successCount = 0;
    let errorCount = 0;
    const startTime = Date.now();

    for (const lesson of lessonsData) {
      try {
        // Insert lesson
        const [insertedLesson] = await db
          .insert(lessons)
          .values({
            titleRu: lesson.titleRu,
            titleAr: lesson.titleAr,
            descriptionRu: lesson.descriptionRu,
            descriptionAr: lesson.descriptionAr,
            contentRu: lesson.contentRu,
            transliteration: lesson.transliteration,
            contentAr: lesson.contentAr,
            level: lesson.level,
            type: lesson.type,
            topic: lesson.topic,
            audioUrl: `https://api.example.com/audio/${lesson.titleRu.replace(/\s+/g, '-').toLowerCase()}.mp3`,
            createdAt: new Date()
          });

        const lessonId = insertedLesson.insertId;

        // Insert vocabulary
        for (const vocab of lesson.vocabulary || []) {
          await db.insert(vocabulary).values({
            lessonId,
            russianWord: vocab.russianWord,
            transliteration: vocab.transliteration,
            arabicTranslation: vocab.arabicTranslation,
            partOfSpeech: vocab.partOfSpeech,
            exampleRu: vocab.exampleRu,
            exampleTransliteration: vocab.exampleTransliteration,
            exampleAr: vocab.exampleAr,
            createdAt: new Date()
          });
        }

        // Insert exercises
        for (const exercise of lesson.exercises || []) {
          const [insertedExercise] = await db
            .insert(exercises)
            .values({
              lessonId,
              type: exercise.type,
              questionRu: exercise.question,
              questionAr: exercise.questionAr,
              createdAt: new Date()
            });

          const exerciseId = insertedExercise.insertId;

          // Insert exercise questions/options
          if (exercise.options) {
            for (const option of exercise.options) {
              await db.insert(exerciseQuestions).values({
                exerciseId,
                questionText: option,
                isCorrect: option === exercise.correctAnswer,
                explanation: exercise.explanation,
                createdAt: new Date()
              });
            }
          }
        }

        successCount++;
        if (successCount % 50 === 0) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          console.log(`✓ Successfully seeded ${successCount} lessons... (${elapsed}s)`);
        }
      } catch (error) {
        errorCount++;
        console.error(`✗ Error seeding lesson "${lesson.titleRu}":`, error.message);
      }
    }

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`\n📊 Seeding Complete:`);
    console.log(`   ✓ Successfully seeded: ${successCount} lessons`);
    console.log(`   ✗ Failed to seed: ${errorCount} lessons`);
    console.log(`   ⏱️  Total time: ${totalTime}s`);
    console.log(`   📈 Success rate: ${((successCount / lessonsData.length) * 100).toFixed(2)}%`);

    return { successCount, errorCount };
  } catch (error) {
    console.error('Fatal error during seeding:', error);
    throw error;
  }
}

// Load lessons from file if provided
const lessonsFile = process.argv[2];
if (!lessonsFile) {
  console.error('Usage: node seed-bulk-lessons.mjs <lessons-json-file>');
  process.exit(1);
}

try {
  const lessonsData = JSON.parse(fs.readFileSync(lessonsFile, 'utf-8'));
  seedLessonsToDatabase(lessonsData)
    .then(() => {
      console.log('\n✅ All lessons have been seeded successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seeding failed:', error);
      process.exit(1);
    });
} catch (error) {
  console.error('Failed to read lessons file:', error.message);
  process.exit(1);
}
