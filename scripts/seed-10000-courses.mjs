#!/usr/bin/env node

/**
 * Seed 10,000 Courses and 100,000+ Flashcards to Database
 * Orchestrates complete data import with progress tracking
 */

import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";

async function seedCourses() {
  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("  💾 Seeding 10,000 Courses and 100,000+ Flashcards");
  console.log("═══════════════════════════════════════════════════════════\n");

  try {
    // Load data files
    const coursesFile = path.join(process.cwd(), "courses-data-10000.json");
    const flashcardsFile = path.join(process.cwd(), "flashcards-data-100000.json");
    const decksFile = path.join(process.cwd(), "flashcard-decks-10000.json");

    if (!fs.existsSync(coursesFile)) {
      throw new Error(`Courses file not found: ${coursesFile}`);
    }
    if (!fs.existsSync(flashcardsFile)) {
      throw new Error(`Flashcards file not found: ${flashcardsFile}`);
    }
    if (!fs.existsSync(decksFile)) {
      throw new Error(`Decks file not found: ${decksFile}`);
    }

    const coursesData = JSON.parse(fs.readFileSync(coursesFile, "utf-8"));
    const flashcardsData = JSON.parse(fs.readFileSync(flashcardsFile, "utf-8"));
    const decksData = JSON.parse(fs.readFileSync(decksFile, "utf-8"));

    console.log(`📖 Loaded ${coursesData.length} courses`);
    console.log(`🎴 Loaded ${flashcardsData.length} flashcards`);
    console.log(`📚 Loaded ${decksData.length} decks\n`);

    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "russian_learning",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    console.log("✓ Connected to database\n");

    const startTime = Date.now();
    let courseCount = 0;
    let moduleCount = 0;
    let lessonCount = 0;
    let exerciseCount = 0;
    let flashcardCount = 0;
    let deckCount = 0;

    // Seed courses
    console.log("📍 Seeding courses...");
    for (let i = 0; i < coursesData.length; i++) {
      const course = coursesData[i];

      try {
        // Insert course
        const [courseResult] = await connection.execute(
          `INSERT INTO courses (courseId, titleAr, titleRu, descriptionAr, descriptionRu, level, category, difficulty, duration, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
          [
            course.courseId,
            course.titleAr,
            course.titleRu,
            course.descriptionAr,
            course.descriptionRu,
            course.level,
            course.category,
            course.difficulty || 5,
            course.duration || 60,
          ]
        );

        courseCount++;

        // Insert modules
        if (course.modules) {
          for (const module of course.modules) {
            const [moduleResult] = await connection.execute(
              `INSERT INTO courseModules (moduleId, courseId, titleAr, titleRu, orderNum, createdAt)
               VALUES (?, ?, ?, ?, ?, NOW())`,
              [
                module.moduleId,
                course.courseId,
                module.titleAr,
                module.titleRu,
                module.orderNum || 1,
              ]
            );

            moduleCount++;

            // Insert lessons
            if (module.lessons) {
              for (let lessonIdx = 0; lessonIdx < module.lessons.length; lessonIdx++) {
                const lesson = module.lessons[lessonIdx];

                const [lessonResult] = await connection.execute(
                  `INSERT INTO courseLessons (courseLessonId, moduleId, titleAr, titleRu, contentRu, contentAr, transliteration, audioUrl, orderNum, createdAt)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
                  [
                    lesson.lessonId,
                    module.moduleId,
                    lesson.titleAr,
                    lesson.titleRu,
                    lesson.contentRu || "",
                    lesson.contentAr || "",
                    lesson.transliteration || "",
                    `https://api.example.com/audio/${lesson.titleRu.replace(/\s+/g, "-").toLowerCase()}.mp3`,
                    lessonIdx + 1,
                  ]
                );

                lessonCount++;

                // Insert exercises
                if (lesson.exercises) {
                  for (let exIdx = 0; exIdx < lesson.exercises.length; exIdx++) {
                    const exercise = lesson.exercises[exIdx];

                    await connection.execute(
                      `INSERT INTO exercises (exerciseId, lessonId, exerciseType, titleAr, descriptionAr, contentJson, orderNum, createdAt)
                       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
                      [
                        `exercise-${lesson.lessonId}-${exIdx}`,
                        lesson.lessonId,
                        exercise.type || "multiple-choice",
                        exercise.questionAr || "",
                        "",
                        JSON.stringify(exercise),
                        exIdx + 1,
                      ]
                    );

                    exerciseCount++;
                  }
                }
              }
            }
          }
        }

        if ((i + 1) % 100 === 0) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          const percentage = (((i + 1) / coursesData.length) * 100).toFixed(1);
          console.log(
            `  ✓ Seeded ${i + 1}/${coursesData.length} courses (${percentage}%)... (${elapsed}s)`
          );
        }
      } catch (error) {
        console.error(`  ✗ Error seeding course ${i + 1}:`, error.message);
      }
    }

    console.log(`✓ Seeded ${courseCount} courses\n`);

    // Seed flashcard decks
    console.log("📍 Seeding flashcard decks...");
    for (let i = 0; i < decksData.length; i++) {
      const deck = decksData[i];

      try {
        await connection.execute(
          `INSERT INTO flashcardDecks (deckId, courseId, titleAr, titleRu, descriptionAr, cardCount, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, NOW())`,
          [
            deck.deckId,
            deck.courseId,
            deck.titleAr,
            deck.titleRu,
            deck.descriptionAr || "",
            deck.cardCount || 0,
          ]
        );

        deckCount++;

        if ((i + 1) % 500 === 0) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          console.log(
            `  ✓ Seeded ${i + 1}/${decksData.length} decks... (${elapsed}s)`
          );
        }
      } catch (error) {
        console.error(`  ✗ Error seeding deck ${i + 1}:`, error.message);
      }
    }

    console.log(`✓ Seeded ${deckCount} decks\n`);

    // Seed flashcards
    console.log("📍 Seeding flashcards...");
    for (let i = 0; i < flashcardsData.length; i++) {
      const card = flashcardsData[i];

      try {
        await connection.execute(
          `INSERT INTO flashcards (cardId, deckId, frontRu, frontTransliteration, backAr, backRu, audioUrl, difficulty, cardType, createdAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
          [
            card.cardId,
            card.deckId,
            card.frontRu,
            card.frontTransliteration || "",
            card.backAr,
            card.backRu || "",
            card.audioUrl || "",
            card.difficulty || 1,
            card.cardType || "vocabulary",
          ]
        );

        flashcardCount++;

        if ((i + 1) % 1000 === 0) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          const percentage = (((i + 1) / flashcardsData.length) * 100).toFixed(1);
          console.log(
            `  ✓ Seeded ${i + 1}/${flashcardsData.length} flashcards (${percentage}%)... (${elapsed}s)`
          );
        }
      } catch (error) {
        console.error(`  ✗ Error seeding flashcard ${i + 1}:`, error.message);
      }
    }

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

    console.log(`\n📊 Seeding Results:`);
    console.log(`   ✓ Courses: ${courseCount}`);
    console.log(`   ✓ Modules: ${moduleCount}`);
    console.log(`   ✓ Lessons: ${lessonCount}`);
    console.log(`   ✓ Exercises: ${exerciseCount}`);
    console.log(`   ✓ Flashcard Decks: ${deckCount}`);
    console.log(`   ✓ Flashcards: ${flashcardCount}`);
    console.log(`   ⏱️  Total time: ${totalTime}s`);

    await connection.end();

    console.log("\n═══════════════════════════════════════════════════════════");
    console.log("✅ Database seeding complete!");
    console.log("═══════════════════════════════════════════════════════════\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Fatal error:", error);
    process.exit(1);
  }
}

seedCourses();
