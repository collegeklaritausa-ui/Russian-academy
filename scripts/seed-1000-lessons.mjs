#!/usr/bin/env node

/**
 * Seed 1000 Lessons to Database
 * Imports generated lessons and populates the database
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seedLessons() {
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('  💾 Seeding 1000 Lessons to Database');
  console.log('═══════════════════════════════════════════════════════════\n');

  try {
    // Load lessons data
    const lessonsFile = path.join(__dirname, '../lessons-data.json');
    if (!fs.existsSync(lessonsFile)) {
      throw new Error(`Lessons file not found: ${lessonsFile}`);
    }

    const lessonsData = JSON.parse(fs.readFileSync(lessonsFile, 'utf-8'));
    console.log(`📖 Loaded ${lessonsData.length} lessons from file\n`);

    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'russian_learning',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log('✓ Connected to database\n');

    let successCount = 0;
    let errorCount = 0;
    const startTime = Date.now();

    // Seed lessons
    for (let i = 0; i < lessonsData.length; i++) {
      const lesson = lessonsData[i];

      try {
        // Insert lesson
        const [lessonResult] = await connection.execute(
          `INSERT INTO lessons (titleRu, titleAr, descriptionRu, descriptionAr, contentRu, transliteration, contentAr, level, type, topic, audioUrl, createdAt) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
          [
            lesson.titleRu,
            lesson.titleAr,
            lesson.descriptionRu,
            lesson.descriptionAr,
            lesson.contentRu,
            lesson.transliteration,
            lesson.contentAr,
            lesson.level,
            lesson.type,
            lesson.topic,
            `https://api.example.com/audio/${lesson.titleRu.replace(/\s+/g, '-').toLowerCase()}.mp3`
          ]
        );

        const lessonId = lessonResult.insertId;

        // Insert vocabulary
        for (const vocab of lesson.vocabulary || []) {
          await connection.execute(
            `INSERT INTO vocabulary (lessonId, russianWord, transliteration, arabicTranslation, partOfSpeech, exampleRu, exampleTransliteration, exampleAr, createdAt)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
            [
              lessonId,
              vocab.russianWord,
              vocab.transliteration,
              vocab.arabicTranslation,
              vocab.partOfSpeech,
              vocab.exampleRu,
              vocab.exampleTransliteration,
              vocab.exampleAr
            ]
          );
        }

        // Insert exercises
        for (const exercise of lesson.exercises || []) {
          const [exerciseResult] = await connection.execute(
            `INSERT INTO exercises (lessonId, type, questionRu, questionAr, createdAt)
             VALUES (?, ?, ?, ?, NOW())`,
            [lessonId, exercise.type, exercise.question, exercise.questionAr]
          );

          const exerciseId = exerciseResult.insertId;

          // Insert exercise options
          if (exercise.options) {
            for (const option of exercise.options) {
              await connection.execute(
                `INSERT INTO exerciseQuestions (exerciseId, questionText, isCorrect, explanation, createdAt)
                 VALUES (?, ?, ?, ?, NOW())`,
                [
                  exerciseId,
                  option,
                  option === exercise.correctAnswer ? 1 : 0,
                  exercise.explanation
                ]
              );
            }
          }
        }

        successCount++;
        if ((i + 1) % 100 === 0) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          console.log(`  ✓ Seeded ${i + 1}/${lessonsData.length} lessons... (${elapsed}s)`);
        }
      } catch (error) {
        errorCount++;
        console.error(`  ✗ Error seeding lesson ${i + 1}:`, error.message);
      }
    }

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`\n📊 Seeding Results:`);
    console.log(`   ✓ Successfully seeded: ${successCount} lessons`);
    console.log(`   ✗ Failed to seed: ${errorCount} lessons`);
    console.log(`   ⏱️  Total time: ${totalTime}s`);
    console.log(`   📈 Success rate: ${((successCount / lessonsData.length) * 100).toFixed(2)}%`);

    await connection.end();

    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('✅ Database seeding complete!');
    console.log('═══════════════════════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
}

seedLessons();
