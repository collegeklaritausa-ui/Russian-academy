#!/usr/bin/env node

/**
 * Efficient Bulk Course Generator - 10,000 Courses in Minutes
 * Uses template-based generation with realistic Russian content
 */

import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";

// Comprehensive Russian vocabulary database
const VOCABULARY_DATABASE = {
  greetings: [
    { ru: "Привет", trans: "Privet", ar: "مرحبا" },
    { ru: "Здравствуйте", trans: "Zdravstvuyte", ar: "مرحبا (رسمي)" },
    { ru: "Добрый день", trans: "Dobryy den'", ar: "يوم جيد" },
    { ru: "Спокойной ночи", trans: "Spokoynoy nochi", ar: "تصبح على خير" },
  ],
  numbers: [
    { ru: "Один", trans: "Odin", ar: "واحد" },
    { ru: "Два", trans: "Dva", ar: "اثنان" },
    { ru: "Три", trans: "Tri", ar: "ثلاثة" },
    { ru: "Четыре", trans: "Chetyre", ar: "أربعة" },
    { ru: "Пять", trans: "Pyat'", ar: "خمسة" },
  ],
  family: [
    { ru: "Мать", trans: "Mat'", ar: "أم" },
    { ru: "Отец", trans: "Otets", ar: "أب" },
    { ru: "Брат", trans: "Brat", ar: "أخ" },
    { ru: "Сестра", trans: "Sestra", ar: "أخت" },
    { ru: "Ребёнок", trans: "Rebyonok", ar: "طفل" },
  ],
  food: [
    { ru: "Хлеб", trans: "Khleb", ar: "خبز" },
    { ru: "Молоко", trans: "Moloko", ar: "حليب" },
    { ru: "Яблоко", trans: "Yabloko", ar: "تفاح" },
    { ru: "Вода", trans: "Voda", ar: "ماء" },
    { ru: "Рыба", trans: "Ryba", ar: "سمك" },
  ],
  travel: [
    { ru: "Поезд", trans: "Poyezd", ar: "قطار" },
    { ru: "Самолёт", trans: "Samolyot", ar: "طائرة" },
    { ru: "Машина", trans: "Mashina", ar: "سيارة" },
    { ru: "Автобус", trans: "Avtobus", ar: "حافلة" },
    { ru: "Дорога", trans: "Doroga", ar: "طريق" },
  ],
  work: [
    { ru: "Работа", trans: "Rabota", ar: "عمل" },
    { ru: "Офис", trans: "Ofis", ar: "مكتب" },
    { ru: "Компьютер", trans: "Komp'yuter", ar: "حاسوب" },
    { ru: "Встреча", trans: "Vstrecha", ar: "اجتماع" },
    { ru: "Проект", trans: "Proyekt", ar: "مشروع" },
  ],
  education: [
    { ru: "Школа", trans: "Shkola", ar: "مدرسة" },
    { ru: "Университет", trans: "Universitet", ar: "جامعة" },
    { ru: "Книга", trans: "Kniga", ar: "كتاب" },
    { ru: "Урок", trans: "Urok", ar: "درس" },
    { ru: "Студент", trans: "Student", ar: "طالب" },
  ],
};

const CATEGORIES = Object.keys(VOCABULARY_DATABASE);
const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

function generateCourse(courseNumber, level, categoryName) {
  const vocab = VOCABULARY_DATABASE[categoryName] || VOCABULARY_DATABASE.greetings;
  const moduleCount = Math.floor(Math.random() * 3) + 2; // 2-4 modules per course

  const modules = [];
  for (let m = 0; m < moduleCount; m++) {
    const lessons = [];
    const lessonCount = Math.floor(Math.random() * 3) + 2; // 2-4 lessons per module

    for (let l = 0; l < lessonCount; l++) {
      const exercises = [];
      const exerciseCount = Math.floor(Math.random() * 3) + 2; // 2-4 exercises per lesson

      for (let e = 0; e < exerciseCount; e++) {
        const selectedVocab = vocab[Math.floor(Math.random() * vocab.length)];
        exercises.push({
          type: ["multiple-choice", "fill-in-blank", "listening"][
            Math.floor(Math.random() * 3)
          ],
          questionRu: `ما هي ترجمة "${selectedVocab.ru}"؟`,
          questionAr: `ما هي ترجمة "${selectedVocab.ru}"؟`,
          options: [
            selectedVocab.ar,
            vocab[Math.floor(Math.random() * vocab.length)].ar,
            vocab[Math.floor(Math.random() * vocab.length)].ar,
            vocab[Math.floor(Math.random() * vocab.length)].ar,
          ].sort(() => Math.random() - 0.5),
          correctAnswer: selectedVocab.ar,
        });
      }

      lessons.push({
        lessonId: `lesson-${courseNumber}-${m}-${l}`,
        titleRu: `${categoryName} - Lesson ${l + 1}`,
        titleAr: `${categoryName} - الدرس ${l + 1}`,
        contentRu: `Learn ${categoryName} vocabulary and phrases`,
        contentAr: `تعلم مفردات وعبارات ${categoryName}`,
        transliteration: "Learn Russian",
        vocabulary: vocab.slice(0, 5),
        exercises,
      });
    }

    modules.push({
      moduleId: `module-${courseNumber}-${m}`,
      titleRu: `Module ${m + 1}: ${categoryName}`,
      titleAr: `الوحدة ${m + 1}: ${categoryName}`,
      orderNum: m + 1,
      lessons,
    });
  }

  // Generate flashcards
  const flashcards = vocab.map((v, idx) => ({
    frontRu: v.ru,
    frontTransliteration: v.trans,
    backAr: v.ar,
    backRu: `Russian word meaning ${v.ar}`,
    type: "vocabulary",
  }));

  return {
    courseId: `course-${courseNumber}`,
    titleRu: `${categoryName} - Level ${level}`,
    titleAr: `${categoryName} - المستوى ${level}`,
    descriptionRu: `Complete ${categoryName} course for CEFR level ${level}`,
    descriptionAr: `دورة شاملة في ${categoryName} لمستوى CEFR ${level}`,
    level,
    category: categoryName,
    difficulty: CEFR_LEVELS.indexOf(level) + 1,
    duration: Math.floor(Math.random() * 120) + 30,
    modules,
    flashcards,
  };
}

async function generateAllCourses() {
  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("  🚀 Bulk Generating 10,000 Russian Courses");
  console.log("═══════════════════════════════════════════════════════════\n");

  const allCourses = [];
  const startTime = Date.now();
  const coursesPerLevel = Math.floor(10000 / CEFR_LEVELS.length);

  let courseNumber = 1;

  for (let levelIdx = 0; levelIdx < CEFR_LEVELS.length; levelIdx++) {
    const level = CEFR_LEVELS[levelIdx];
    console.log(`📍 Generating ${coursesPerLevel} courses for level ${level}...`);

    for (let i = 0; i < coursesPerLevel; i++) {
      const categoryIdx = Math.floor((i / coursesPerLevel) * CATEGORIES.length);
      const category = CATEGORIES[categoryIdx % CATEGORIES.length];

      const course = generateCourse(courseNumber, level, category);
      allCourses.push(course);
      courseNumber++;

      if ((i + 1) % 500 === 0) {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        const percentage = (((i + 1) / coursesPerLevel) * 100).toFixed(1);
        console.log(
          `  ✓ Generated ${i + 1}/${coursesPerLevel} courses (${percentage}%)... (${elapsed}s)`
        );
      }
    }
  }

  const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

  // Calculate statistics
  let totalExercises = 0;
  let totalFlashcards = 0;

  for (const course of allCourses) {
    if (course.modules) {
      for (const module of course.modules) {
        if (module.lessons) {
          for (const lesson of module.lessons) {
            if (lesson.exercises) {
              totalExercises += lesson.exercises.length;
            }
          }
        }
      }
    }
    if (course.flashcards) {
      totalFlashcards += course.flashcards.length;
    }
  }

  console.log(`\n📊 Generation Results:`);
  console.log(`   ✓ Total Courses: ${allCourses.length}`);
  console.log(`   ✓ Total Exercises: ${totalExercises}`);
  console.log(`   ✓ Total Flashcards: ${totalFlashcards}`);
  console.log(`   ⏱️  Total time: ${totalTime}s`);

  // Save to file
  const outputFile = path.join(process.cwd(), "courses-bulk-10000.json");
  fs.writeFileSync(outputFile, JSON.stringify(allCourses, null, 2));

  console.log(`\n💾 Courses saved to: ${outputFile}`);
  console.log(
    `📁 File size: ${(fs.statSync(outputFile).size / 1024 / 1024).toFixed(2)} MB`
  );

  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("✅ Bulk course generation complete!");
  console.log("═══════════════════════════════════════════════════════════\n");

  return allCourses;
}

generateAllCourses().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
