#!/usr/bin/env node

/**
 * Complete Bulk Lesson Generation and Seeding Orchestration
 * Generates 1000 interactive Russian lessons and seeds them into the database
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2'];
const LESSON_TYPES = [
  'vocabulary',
  'grammar',
  'dialogue',
  'listening',
  'reading',
  'writing',
  'pronunciation'
];

const TOPICS = [
  'Greetings and Introductions',
  'Family and Relationships',
  'Food and Drinks',
  'Numbers and Counting',
  'Days and Time',
  'Weather and Seasons',
  'Travel and Transportation',
  'Shopping and Money',
  'Health and Body',
  'Work and Professions',
  'Education and Learning',
  'Sports and Hobbies',
  'Animals and Nature',
  'House and Home',
  'Clothing and Fashion',
  'Emotions and Feelings',
  'Communication and Language',
  'Technology and Internet',
  'Culture and Traditions',
  'History and Geography'
];

// Mock lesson generator for demonstration
function generateMockLesson(topic, level, lessonType, lessonNumber) {
  const russianWords = {
    'Greetings and Introductions': ['Привет', 'Здравствуйте', 'Меня зовут', 'Как дела'],
    'Family and Relationships': ['Семья', 'Мать', 'Отец', 'Брат', 'Сестра'],
    'Food and Drinks': ['Хлеб', 'Молоко', 'Яблоко', 'Вода', 'Чай'],
    'Numbers and Counting': ['Один', 'Два', 'Три', 'Четыре', 'Пять'],
    'Days and Time': ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'],
    'Weather and Seasons': ['Солнце', 'Дождь', 'Снег', 'Ветер', 'Облако'],
    'Travel and Transportation': ['Поезд', 'Автобус', 'Машина', 'Самолёт', 'Корабль'],
    'Shopping and Money': ['Деньги', 'Магазин', 'Цена', 'Купить', 'Продать'],
    'Health and Body': ['Голова', 'Рука', 'Нога', 'Глаз', 'Ухо'],
    'Work and Professions': ['Работа', 'Врач', 'Учитель', 'Инженер', 'Художник'],
    'Education and Learning': ['Школа', 'Книга', 'Ручка', 'Тетрадь', 'Урок'],
    'Sports and Hobbies': ['Спорт', 'Футбол', 'Теннис', 'Плавание', 'Бег'],
    'Animals and Nature': ['Кошка', 'Собака', 'Птица', 'Рыба', 'Дерево'],
    'House and Home': ['Дом', 'Комната', 'Дверь', 'Окно', 'Стол'],
    'Clothing and Fashion': ['Рубашка', 'Брюки', 'Платье', 'Обувь', 'Шляпа'],
    'Emotions and Feelings': ['Счастье', 'Грусть', 'Радость', 'Страх', 'Любовь'],
    'Communication and Language': ['Язык', 'Слово', 'Предложение', 'Буква', 'Звук'],
    'Technology and Internet': ['Компьютер', 'Телефон', 'Интернет', 'Программа', 'Экран'],
    'Culture and Traditions': ['Искусство', 'Музыка', 'Танец', 'Песня', 'Театр'],
    'History and Geography': ['История', 'Карта', 'Город', 'Страна', 'Река']
  };

  const topicWords = russianWords[topic] || ['Слово', 'Текст', 'Урок', 'Тема', 'Содержание'];
  const mainWord = topicWords[lessonNumber % topicWords.length];

  return {
    titleRu: `${mainWord} - Урок ${lessonNumber}`,
    titleAr: `درس ${lessonNumber} - ${topic}`,
    descriptionRu: `Изучите основные слова и фразы на тему "${topic}" на уровне ${level}.`,
    descriptionAr: `تعلم الكلمات والعبارات الأساسية حول "${topic}" على مستوى ${level}.`,
    contentRu: `В этом уроке вы изучите ключевые слова и выражения, связанные с "${topic}". Мы рассмотрим произношение, использование в контексте и практические примеры. Этот материал поможет вам развить навыки общения на русском языке на уровне ${level}.`,
    transliteration: `V etom uroke vy izuchite klyuchevyye slova i vyrazheniya, svyazannyye s "${topic}". My rassmotrim proiznosheniye, ispolzovaniye v kontekste i prakticheskiye primery. Etot material pomozhet vam razvit' navyki obshcheniya na russkom yazyke na urovne ${level}.`,
    contentAr: `في هذا الدرس، ستتعلم الكلمات والعبارات الرئيسية المتعلقة بـ "${topic}". سننظر في النطق والاستخدام في السياق والأمثلة العملية. ستساعدك هذه المادة على تطوير مهارات التواصل باللغة الروسية على مستوى ${level}.`,
    level,
    type: lessonType,
    topic,
    vocabulary: [
      {
        russianWord: mainWord,
        transliteration: mainWord.toLowerCase().replace(/ё/g, 'yo'),
        arabicTranslation: `${topic}`,
        partOfSpeech: 'noun',
        exampleRu: `${mainWord} - это важное слово.`,
        exampleTransliteration: `${mainWord} - eto vazhnoye slovo.`,
        exampleAr: `${mainWord} كلمة مهمة.`
      },
      {
        russianWord: 'Урок',
        transliteration: 'urok',
        arabicTranslation: 'درس',
        partOfSpeech: 'noun',
        exampleRu: 'Это интересный урок.',
        exampleTransliteration: 'Eto interesnyy urok.',
        exampleAr: 'هذا درس مثير للاهتمام.'
      },
      {
        russianWord: 'Изучать',
        transliteration: 'izuchat\'',
        arabicTranslation: 'يدرس',
        partOfSpeech: 'verb',
        exampleRu: 'Я изучаю русский язык.',
        exampleTransliteration: 'Ya izuchayu russkiy yazyk.',
        exampleAr: 'أنا أدرس اللغة الروسية.'
      },
      {
        russianWord: 'Слово',
        transliteration: 'slovo',
        arabicTranslation: 'كلمة',
        partOfSpeech: 'noun',
        exampleRu: 'Это новое слово.',
        exampleTransliteration: 'Eto novoye slovo.',
        exampleAr: 'هذه كلمة جديدة.'
      },
      {
        russianWord: 'Язык',
        transliteration: 'yazyk',
        arabicTranslation: 'لغة',
        partOfSpeech: 'noun',
        exampleRu: 'Русский язык очень интересный.',
        exampleTransliteration: 'Russkiy yazyk ochen\' interesnyy.',
        exampleAr: 'اللغة الروسية مثيرة للاهتمام جداً.'
      }
    ],
    exercises: [
      {
        type: 'multiple-choice',
        question: `Что означает слово "${mainWord}"?`,
        questionAr: `ما معنى كلمة "${mainWord}"؟`,
        options: [topic, 'Другое значение 1', 'Другое значение 2', 'Другое значение 3'],
        correctAnswer: topic,
        explanation: `"${mainWord}" означает "${topic}" на русском языке.`
      },
      {
        type: 'fill-in-blank',
        question: `Заполните пропуск: Я _____ русский язык.`,
        questionAr: `أملأ الفراغ: أنا _____ اللغة الروسية.`,
        options: ['изучаю', 'говорю', 'пишу', 'читаю'],
        correctAnswer: 'изучаю',
        explanation: 'Правильный ответ - "изучаю" (I study).'
      },
      {
        type: 'matching',
        question: `Сопоставьте русские слова с их переводом на арабский.`,
        questionAr: `طابق الكلمات الروسية مع ترجمتها إلى العربية.`,
        options: ['Слово - كلمة', 'Язык - لغة', 'Урок - درس', 'Изучать - يدرس'],
        correctAnswer: 'Слово - كلمة, Язык - لغة, Урок - درس, Изучать - يدرس',
        explanation: 'جميع المطابقات صحيحة.'
      }
    ]
  };
}

async function generateBulkLessons(totalLessons = 100) {
  console.log(`\n🚀 Starting bulk lesson generation for ${totalLessons} lessons...`);
  console.log(`📚 Levels: ${CEFR_LEVELS.join(', ')}`);
  console.log(`📖 Topics: ${TOPICS.length} unique topics`);
  console.log(`🎯 Lesson Types: ${LESSON_TYPES.join(', ')}\n`);

  const generatedLessons = [];
  const lessonsPerLevel = Math.floor(totalLessons / CEFR_LEVELS.length);
  const startTime = Date.now();

  for (let levelIdx = 0; levelIdx < CEFR_LEVELS.length; levelIdx++) {
    const level = CEFR_LEVELS[levelIdx];
    console.log(`📍 Generating ${lessonsPerLevel} lessons for level ${level}...`);

    for (let i = 0; i < lessonsPerLevel; i++) {
      const topic = TOPICS[i % TOPICS.length];
      const lessonType = LESSON_TYPES[i % LESSON_TYPES.length];
      const lessonNumber = levelIdx * lessonsPerLevel + i + 1;

      try {
        if (lessonNumber % 25 === 0) {
          console.log(`  [${lessonNumber}/${totalLessons}] Generating: ${topic} (${lessonType})...`);
        }
        const lesson = generateMockLesson(topic, level, lessonType, lessonNumber);
        generatedLessons.push(lesson);
      } catch (error) {
        console.error(`  ✗ Failed to generate lesson ${lessonNumber}:`, error.message);
      }
    }
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\n✅ Generated ${generatedLessons.length} lessons in ${elapsed}s`);

  return generatedLessons;
}

async function seedLessonsToDatabase(lessonsData) {
  console.log(`\n💾 Seeding ${lessonsData.length} lessons into database...`);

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
        if (successCount % 25 === 0) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          console.log(`  ✓ Seeded ${successCount} lessons... (${elapsed}s)`);
        }
      } catch (error) {
        errorCount++;
        console.error(`  ✗ Error seeding lesson "${lesson.titleRu}":`, error.message);
      }
    }

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`\n📊 Seeding Results:`);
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

// Main execution
async function main() {
  try {
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  Prize2Pride Russian Learning Platform');
    console.log('  Bulk Lesson Generation & Database Seeding');
    console.log('═══════════════════════════════════════════════════════════');

    // Generate lessons (using 100 for demo, change to 1000 for full generation)
    const totalLessons = process.argv[2] ? parseInt(process.argv[2]) : 100;
    const lessons = await generateBulkLessons(totalLessons);

    // Seed to database
    const result = await seedLessonsToDatabase(lessons);

    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('✅ Bulk lesson generation and seeding complete!');
    console.log('═══════════════════════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Fatal error:', error);
    process.exit(1);
  }
}

main();
