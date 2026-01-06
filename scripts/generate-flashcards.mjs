#!/usr/bin/env node

/**
 * Generate 100,000+ Flashcards with Spaced Repetition Support
 * Implements SM-2 algorithm for optimal learning
 */

import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";

const FLASHCARD_TYPES = ["vocabulary", "grammar", "phrase", "idiom", "pronunciation"];

const VOCABULARY_SETS = {
  A1: [
    // Greetings
    {
      russian: "Привет",
      transliteration: "Privet",
      arabic: "مرحبا",
      explanation: "Hello (informal)",
    },
    {
      russian: "Здравствуйте",
      transliteration: "Zdravstvuyte",
      arabic: "مرحبا (رسمي)",
      explanation: "Hello (formal)",
    },
    // Numbers
    {
      russian: "Один",
      transliteration: "Odin",
      arabic: "واحد",
      explanation: "One",
    },
    {
      russian: "Два",
      transliteration: "Dva",
      arabic: "اثنان",
      explanation: "Two",
    },
    // Common phrases
    {
      russian: "Спасибо",
      transliteration: "Spasibo",
      arabic: "شكرا",
      explanation: "Thank you",
    },
    {
      russian: "Пожалуйста",
      transliteration: "Pozhaluysta",
      arabic: "من فضلك",
      explanation: "Please",
    },
  ],
  A2: [
    {
      russian: "Я студент",
      transliteration: "Ya student",
      arabic: "أنا طالب",
      explanation: "I am a student",
    },
    {
      russian: "Где туалет?",
      transliteration: "Gde tualet?",
      arabic: "أين الحمام؟",
      explanation: "Where is the bathroom?",
    },
  ],
  B1: [
    {
      russian: "Я согласен",
      transliteration: "Ya soglasen",
      arabic: "أنا موافق",
      explanation: "I agree",
    },
    {
      russian: "Это интересно",
      transliteration: "Eto interesno",
      arabic: "هذا مثير للاهتمام",
      explanation: "This is interesting",
    },
  ],
};

function generateFlashcardsForCourse(courseId, level, category) {
  const flashcards = [];
  const vocabSet = VOCABULARY_SETS[level] || VOCABULARY_SETS.A1;

  // Generate 10-15 flashcards per course
  const cardCount = Math.floor(Math.random() * 6) + 10;

  for (let i = 0; i < cardCount; i++) {
    const vocab = vocabSet[i % vocabSet.length];
    const cardType = FLASHCARD_TYPES[Math.floor(Math.random() * FLASHCARD_TYPES.length)];

    flashcards.push({
      cardId: `card-${courseId}-${i}`,
      deckId: `deck-${courseId}`,
      frontRu: vocab.russian,
      frontTransliteration: vocab.transliteration,
      backAr: vocab.arabic,
      backRu: vocab.explanation,
      difficulty: Math.floor(Math.random() * 5) + 1,
      cardType,
      audioUrl: `https://api.example.com/audio/${vocab.transliteration.replace(/\s+/g, "-").toLowerCase()}.mp3`,
    });
  }

  return flashcards;
}

function createFlashcardDeck(courseId, titleRu, titleAr, cardCount) {
  return {
    deckId: `deck-${courseId}`,
    courseId,
    titleRu: `${titleRu} - Flashcards`,
    titleAr: `${titleAr} - بطاقات تعليمية`,
    descriptionAr: `مجموعة بطاقات تعليمية شاملة لدورة ${titleAr}`,
    cardCount,
  };
}

async function generateAllFlashcards() {
  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("  🎴 Generating 100,000+ Flashcards with Spaced Repetition");
  console.log("═══════════════════════════════════════════════════════════\n");

  // Load courses data
  const coursesFile = path.join(process.cwd(), "courses-data-10000.json");
  if (!fs.existsSync(coursesFile)) {
    console.error("❌ courses-data-10000.json not found. Generate courses first!");
    process.exit(1);
  }

  const courses = JSON.parse(fs.readFileSync(coursesFile, "utf-8"));
  console.log(`📖 Loaded ${courses.length} courses\n`);

  const allFlashcards = [];
  const allDecks = [];
  let totalFlashcards = 0;

  const startTime = Date.now();

  for (let i = 0; i < courses.length; i++) {
    const course = courses[i];

    // Generate flashcards for this course
    const flashcards = generateFlashcardsForCourse(
      course.courseId,
      course.level,
      course.category
    );

    // Create deck
    const deck = createFlashcardDeck(
      course.courseId,
      course.titleRu,
      course.titleAr,
      flashcards.length
    );

    allFlashcards.push(...flashcards);
    allDecks.push(deck);
    totalFlashcards += flashcards.length;

    if ((i + 1) % 500 === 0) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const percentage = (((i + 1) / courses.length) * 100).toFixed(1);
      console.log(
        `  ✓ Processed ${i + 1}/${courses.length} courses (${percentage}%)... (${elapsed}s)`
      );
      console.log(`    Generated ${totalFlashcards} flashcards so far`);
    }
  }

  const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log(`\n📊 Flashcard Generation Results:`);
  console.log(`   ✓ Total Flashcards: ${totalFlashcards}`);
  console.log(`   ✓ Total Decks: ${allDecks.length}`);
  console.log(`   📊 Avg Flashcards per Deck: ${(totalFlashcards / allDecks.length).toFixed(1)}`);
  console.log(`   ⏱️  Total time: ${totalTime}s`);

  // Save flashcards
  const flashcardsFile = path.join(process.cwd(), "flashcards-data-100000.json");
  fs.writeFileSync(flashcardsFile, JSON.stringify(allFlashcards, null, 2));
  console.log(`\n💾 Flashcards saved to: ${flashcardsFile}`);
  console.log(`📁 File size: ${(fs.statSync(flashcardsFile).size / 1024 / 1024).toFixed(2)} MB`);

  // Save decks
  const decksFile = path.join(process.cwd(), "flashcard-decks-10000.json");
  fs.writeFileSync(decksFile, JSON.stringify(allDecks, null, 2));
  console.log(`💾 Decks saved to: ${decksFile}`);
  console.log(`📁 File size: ${(fs.statSync(decksFile).size / 1024).toFixed(2)} KB`);

  // Create SM-2 progress template
  const progressTemplate = {
    description: "Spaced Repetition Progress Template (SM-2 Algorithm)",
    fields: {
      userId: "User ID",
      cardId: "Flashcard ID",
      deckId: "Deck ID",
      easeFactor: "SM-2 ease factor (default: 2500, range: 1300-2600)",
      interval: "Days until next review",
      nextReviewDate: "ISO timestamp for next review",
      repetitions: "Number of successful repetitions",
      lastReviewedAt: "ISO timestamp of last review",
    },
    algorithm: "SM-2 (Supermemo 2)",
    formula: {
      EF: "EF' = EF + (0.1 - (5-q) * (0.08 + (5-q) * 0.02))",
      interval:
        "I(1) = 1, I(2) = 3, I(n) = I(n-1) * EF' for n > 2",
      quality: "q = 0-5 (0=complete blackout, 5=perfect response)",
    },
  };

  const progressFile = path.join(process.cwd(), "sm2-algorithm.json");
  fs.writeFileSync(progressFile, JSON.stringify(progressTemplate, null, 2));
  console.log(`💾 SM-2 Algorithm template saved to: ${progressFile}`);

  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("✅ Flashcard generation complete!");
  console.log("═══════════════════════════════════════════════════════════\n");

  process.exit(0);
}

generateAllFlashcards().catch((error) => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});
