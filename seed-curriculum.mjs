import fs from 'fs';
import mysql from 'mysql2/promise';

const curriculum = JSON.parse(fs.readFileSync('./curriculum.json', 'utf-8'));

async function seedDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'russian_learning',
  });

  try {
    console.log('Starting curriculum seeding...');

    // Seed units
    for (const unit of curriculum.curriculum.units) {
      await connection.execute(
        'INSERT INTO units (unitId, titleAr, titleRu, descriptionAr, orderNum) VALUES (?, ?, ?, ?, ?)',
        [unit.id, unit.title_ar, unit.title_ru, unit.description_ar, unit.order]
      );
      console.log(`✓ Seeded unit: ${unit.id}`);

      // Seed lessons for this unit
      for (const lesson of unit.lessons) {
        let contentType = 'vocabulary';
        if (lesson.grammar_content) contentType = 'grammar';
        if (lesson.id.includes('alphabet')) contentType = 'alphabet';

        await connection.execute(
          'INSERT INTO lessons (lessonId, unitId, titleAr, titleRu, orderNum, contentType) VALUES (?, ?, ?, ?, ?, ?)',
          [lesson.id, unit.id, lesson.title_ar, lesson.title_ru, lesson.order, contentType]
        );
        console.log(`  ✓ Seeded lesson: ${lesson.id}`);

        // Seed vocabulary
        if (lesson.vocabulary) {
          for (let i = 0; i < lesson.vocabulary.length; i++) {
            const vocab = lesson.vocabulary[i];
            await connection.execute(
              'INSERT INTO vocabulary (lessonId, russian, transliteration, arabicTranslation, orderNum) VALUES (?, ?, ?, ?, ?)',
              [lesson.id, vocab.russian, vocab.transliteration, vocab.arabic, i + 1]
            );
          }
          console.log(`    ✓ Seeded ${lesson.vocabulary.length} vocabulary items`);
        }

        // Seed grammar content
        if (lesson.grammar_content) {
          const grammarJson = JSON.stringify(lesson.grammar_content);
          await connection.execute(
            'INSERT INTO exercises (exerciseId, lessonId, exerciseType, titleAr, descriptionAr, contentJson, orderNum) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [`grammar_${lesson.id}`, lesson.id, 'grammar', lesson.title_ar, lesson.grammar_content.explanation_ar, grammarJson, 1]
          );
          console.log(`    ✓ Seeded grammar content`);
        }
      }
    }

    console.log('✅ Curriculum seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding curriculum:', error);
  } finally {
    await connection.end();
  }
}

seedDatabase();
