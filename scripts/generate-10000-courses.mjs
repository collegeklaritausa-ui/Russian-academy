#!/usr/bin/env node

/**
 * Generate 10,000 Comprehensive Russian Courses with Exercises and Flashcards
 * Powered by LLM for authentic, high-quality content
 */

import { invokeLLM } from "../server/_core/llm.ts";
import { nanoid } from "nanoid";

const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const CATEGORIES = [
  "Greetings",
  "Family",
  "Food",
  "Numbers",
  "Time",
  "Weather",
  "Travel",
  "Shopping",
  "Health",
  "Work",
  "Education",
  "Sports",
  "Animals",
  "House",
  "Clothing",
  "Emotions",
  "Communication",
  "Technology",
  "Culture",
  "History",
  "Geography",
  "Arts",
  "Music",
  "Literature",
  "Science",
  "Business",
  "Law",
  "Politics",
  "Religion",
  "Philosophy",
];

const LESSON_TYPES = [
  "vocabulary",
  "grammar",
  "dialogue",
  "listening",
  "reading",
  "writing",
  "pronunciation",
];

async function generateCourseContent(courseNumber, level, category) {
  const prompt = `Generate a comprehensive Russian language course for Prize2Pride platform.

Course #${courseNumber} | Level: ${level} | Category: ${category}

Create a JSON object with this exact structure:
{
  "courseId": "course-${courseNumber}",
  "titleRu": "[Russian course title about ${category}]",
  "titleAr": "[Arabic translation of title]",
  "descriptionRu": "[2-3 sentence Russian description]",
  "descriptionAr": "[Arabic translation]",
  "difficulty": ${Math.floor(Math.random() * 10) + 1},
  "duration": ${Math.floor(Math.random() * 120) + 30},
  "modules": [
    {
      "moduleId": "module-${courseNumber}-1",
      "titleRu": "[Module 1 title]",
      "titleAr": "[Arabic translation]",
      "lessons": [
        {
          "lessonId": "lesson-${courseNumber}-1-1",
          "titleRu": "[Lesson title]",
          "titleAr": "[Arabic translation]",
          "contentRu": "[Lesson content in Russian]",
          "contentAr": "[Arabic translation]",
          "transliteration": "[Latin transliteration]",
          "vocabulary": [
            {
              "russian": "[Russian word]",
              "transliteration": "[Latin transliteration]",
              "arabic": "[Arabic translation]"
            }
          ],
          "exercises": [
            {
              "type": "multiple-choice",
              "questionRu": "[Question in Russian]",
              "questionAr": "[Arabic translation]",
              "options": ["[Option 1]", "[Option 2]", "[Option 3]", "[Option 4]"],
              "correctAnswer": "[Correct option]"
            }
          ]
        }
      ]
    }
  ],
  "flashcards": [
    {
      "frontRu": "[Russian word/phrase]",
      "frontTransliteration": "[Latin transliteration]",
      "backAr": "[Arabic translation]",
      "backRu": "[Russian explanation]",
      "type": "vocabulary"
    }
  ]
}

Ensure all content is authentic Russian language learning material suitable for CEFR level ${level}. 
Include proper transliteration using Latin characters. 
Provide accurate Arabic translations for Tunisian learners.
Make content engaging and practical for real-world use.`;

  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are an expert Russian language curriculum designer for Prize2Pride platform. Generate authentic, high-quality Russian learning content with proper transliteration and Arabic translations.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "course_content",
          strict: false,
          schema: {
            type: "object",
            properties: {
              courseId: { type: "string" },
              titleRu: { type: "string" },
              titleAr: { type: "string" },
              descriptionRu: { type: "string" },
              descriptionAr: { type: "string" },
              difficulty: { type: "number" },
              duration: { type: "number" },
              modules: { type: "array" },
              flashcards: { type: "array" },
            },
          },
        },
      },
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error generating course ${courseNumber}:`, error.message);
    return null;
  }
}

async function generateAllCourses() {
  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("  🚀 Prize2Pride Russian Learning Platform");
  console.log("  Generating 10,000 Comprehensive Courses with Flashcards");
  console.log("═══════════════════════════════════════════════════════════\n");

  const allCourses = [];
  const startTime = Date.now();
  let successCount = 0;
  let errorCount = 0;

  // Generate 10,000 courses
  // 1,666 courses per level (A1-C2 = 6 levels)
  // Multiple categories per level
  const coursesPerLevel = Math.floor(10000 / CEFR_LEVELS.length);

  for (let levelIdx = 0; levelIdx < CEFR_LEVELS.length; levelIdx++) {
    const level = CEFR_LEVELS[levelIdx];
    console.log(`📍 Generating ${coursesPerLevel} courses for level ${level}...`);

    for (let i = 0; i < coursesPerLevel; i++) {
      const courseNumber = levelIdx * coursesPerLevel + i + 1;
      const categoryIdx = Math.floor(
        (i / coursesPerLevel) * CATEGORIES.length
      );
      const category = CATEGORIES[categoryIdx % CATEGORIES.length];

      try {
        const courseContent = await generateCourseContent(
          courseNumber,
          level,
          category
        );

        if (courseContent) {
          allCourses.push({
            ...courseContent,
            level,
            category,
            courseNumber,
          });
          successCount++;

          if (successCount % 100 === 0) {
            const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
            const percentage = ((successCount / 10000) * 100).toFixed(1);
            console.log(
              `  ✓ Generated ${successCount}/10000 courses (${percentage}%)... (${elapsed}s)`
            );
          }
        } else {
          errorCount++;
        }
      } catch (error) {
        errorCount++;
        console.error(`  ✗ Error on course ${courseNumber}:`, error.message);
      }

      // Rate limiting
      if (i % 10 === 0) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }
  }

  const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log(`\n📊 Generation Results:`);
  console.log(`   ✓ Successfully generated: ${successCount} courses`);
  console.log(`   ✗ Failed to generate: ${errorCount} courses`);
  console.log(`   ⏱️  Total time: ${totalTime}s`);
  console.log(`   📈 Success rate: ${((successCount / 10000) * 100).toFixed(2)}%`);

  // Calculate content statistics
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

  console.log(`\n📚 Content Statistics:`);
  console.log(`   📖 Total Courses: ${allCourses.length}`);
  console.log(`   📝 Total Exercises: ${totalExercises}`);
  console.log(`   🎴 Total Flashcards: ${totalFlashcards}`);
  console.log(`   📊 Avg Exercises per Course: ${(totalExercises / allCourses.length).toFixed(1)}`);
  console.log(`   📊 Avg Flashcards per Course: ${(totalFlashcards / allCourses.length).toFixed(1)}`);

  return allCourses;
}

async function main() {
  try {
    const courses = await generateAllCourses();

    // Save to file
    const fs = await import("fs");
    const path = await import("path");
    const outputFile = path.join(
      process.cwd(),
      "courses-data-10000.json"
    );

    fs.writeFileSync(outputFile, JSON.stringify(courses, null, 2));

    console.log(`\n💾 Courses saved to: ${outputFile}`);
    console.log(`📁 File size: ${(fs.statSync(outputFile).size / 1024 / 1024).toFixed(2)} MB`);

    console.log("\n═══════════════════════════════════════════════════════════");
    console.log("✅ Course generation complete!");
    console.log("═══════════════════════════════════════════════════════════\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Fatal error:", error);
    process.exit(1);
  }
}

main();
