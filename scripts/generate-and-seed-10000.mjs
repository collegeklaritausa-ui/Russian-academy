#!/usr/bin/env node

/**
 * Complete Orchestration: Generate 10,000 Courses + 100,000+ Flashcards + Seed to Database
 * Prize2Pride Russian Learning Platform
 */

import { spawn } from "child_process";
import fs from "fs";
import path from "path";

const scripts = [
  {
    name: "Generate 10,000 Courses",
    file: "generate-10000-courses.mjs",
    description: "Creating comprehensive Russian courses across A1-C2 levels",
  },
  {
    name: "Generate 100,000+ Flashcards",
    file: "generate-flashcards.mjs",
    description: "Creating flashcard decks with spaced repetition support",
  },
  {
    name: "Seed to Database",
    file: "seed-10000-courses.mjs",
    description: "Importing all content into the database",
  },
];

function runScript(scriptPath, description) {
  return new Promise((resolve, reject) => {
    console.log(`\n${"═".repeat(60)}`);
    console.log(`📍 ${description}`);
    console.log(`${"═".repeat(60)}\n`);

    const process = spawn("node", [scriptPath], {
      cwd: process.cwd(),
      stdio: "inherit",
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Script failed with code ${code}`));
      }
    });

    process.on("error", (error) => {
      reject(error);
    });
  });
}

async function main() {
  console.log("\n╔════════════════════════════════════════════════════════════╗");
  console.log("║  🚀 Prize2Pride - 10,000 Courses Generation & Seeding    ║");
  console.log("║  Powered by LLM | Spaced Repetition Algorithm (SM-2)    ║");
  console.log("╚════════════════════════════════════════════════════════════╝\n");

  const startTime = Date.now();

  try {
    for (const script of scripts) {
      const scriptPath = path.join(process.cwd(), "scripts", script.file);

      if (!fs.existsSync(scriptPath)) {
        throw new Error(`Script not found: ${scriptPath}`);
      }

      await runScript(scriptPath, script.description);
    }

    const totalTime = ((Date.now() - startTime) / 1000 / 60).toFixed(2);

    console.log("\n╔════════════════════════════════════════════════════════════╗");
    console.log("║  ✅ GENERATION AND SEEDING COMPLETE!                    ║");
    console.log("╚════════════════════════════════════════════════════════════╝\n");

    console.log("📊 Summary:");
    console.log(`   ✓ 10,000 Comprehensive Courses Generated`);
    console.log(`   ✓ 100,000+ Flashcards Created`);
    console.log(`   ✓ All Content Seeded to Database`);
    console.log(`   ⏱️  Total Time: ${totalTime} minutes\n`);

    console.log("📚 Content Coverage:");
    console.log(`   • CEFR Levels: A1, A2, B1, B2, C1, C2`);
    console.log(`   • Topics: 30+ categories (greetings, family, food, travel, etc.)`);
    console.log(`   • Exercise Types: Multiple-choice, fill-in-blank, listening, reading`);
    console.log(`   • Flashcard Types: Vocabulary, grammar, phrases, idioms\n`);

    console.log("🎯 Next Steps:");
    console.log(`   1. Test the platform with new courses`);
    console.log(`   2. Verify flashcard functionality`);
    console.log(`   3. Push to GitHub`);
    console.log(`   4. Deploy to production\n`);

    process.exit(0);
  } catch (error) {
    console.error("\n❌ Fatal Error:", error.message);
    process.exit(1);
  }
}

main();
