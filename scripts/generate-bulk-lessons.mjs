#!/usr/bin/env node

/**
 * Bulk Lesson Generation Script
 * Generates 1000 interactive Russian lessons for A1-B2 levels
 * Uses LLM to create diverse, contextual content
 */

import fetch from 'node-fetch';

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

async function generateLessonWithLLM(topic, level, lessonType, lessonNumber) {
  const prompt = `You are an expert Russian language teacher creating an interactive lesson for Tunisian Arabic speakers.

Generate a complete Russian lesson with the following specifications:
- Topic: ${topic}
- CEFR Level: ${level}
- Lesson Type: ${lessonType}
- Lesson Number: ${lessonNumber}

Return a JSON object with this exact structure:
{
  "titleRu": "Russian title (2-5 words)",
  "titleAr": "Arabic title in Tunisian dialect",
  "descriptionRu": "Brief Russian description (1-2 sentences)",
  "descriptionAr": "Brief Arabic description in Tunisian dialect",
  "contentRu": "Main lesson content in Russian (100-200 words)",
  "transliteration": "Latin transliteration of contentRu",
  "contentAr": "Explanation in Tunisian Arabic dialect",
  "vocabulary": [
    {
      "russianWord": "word",
      "transliteration": "transliteration",
      "arabicTranslation": "translation in Tunisian Arabic",
      "partOfSpeech": "noun/verb/adjective/etc",
      "exampleRu": "Example sentence in Russian",
      "exampleTransliteration": "Transliteration of example",
      "exampleAr": "Example translation in Tunisian Arabic"
    }
  ],
  "exercises": [
    {
      "type": "multiple-choice",
      "question": "Question in Russian",
      "questionAr": "Question in Tunisian Arabic",
      "options": ["option1", "option2", "option3", "option4"],
      "correctAnswer": "correct option",
      "explanation": "Why this is correct"
    }
  ]
}

Requirements:
- Include 5-10 vocabulary items
- Include 3-5 interactive exercises
- Ensure content is age-appropriate and practical
- Use authentic Russian examples
- Provide clear Tunisian Arabic explanations
- Make exercises engaging and educational`;

  try {
    const response = await fetch(process.env.BUILT_IN_FORGE_API_URL + '/llm/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.BUILT_IN_FORGE_API_KEY}`
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'system',
            content: 'You are a Russian language curriculum expert. Return only valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'lesson_content',
            strict: true,
            schema: {
              type: 'object',
              properties: {
                titleRu: { type: 'string' },
                titleAr: { type: 'string' },
                descriptionRu: { type: 'string' },
                descriptionAr: { type: 'string' },
                contentRu: { type: 'string' },
                transliteration: { type: 'string' },
                contentAr: { type: 'string' },
                vocabulary: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      russianWord: { type: 'string' },
                      transliteration: { type: 'string' },
                      arabicTranslation: { type: 'string' },
                      partOfSpeech: { type: 'string' },
                      exampleRu: { type: 'string' },
                      exampleTransliteration: { type: 'string' },
                      exampleAr: { type: 'string' }
                    },
                    required: [
                      'russianWord',
                      'transliteration',
                      'arabicTranslation',
                      'partOfSpeech',
                      'exampleRu',
                      'exampleTransliteration',
                      'exampleAr'
                    ]
                  }
                },
                exercises: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      type: { type: 'string' },
                      question: { type: 'string' },
                      questionAr: { type: 'string' },
                      options: { type: 'array', items: { type: 'string' } },
                      correctAnswer: { type: 'string' },
                      explanation: { type: 'string' }
                    },
                    required: ['type', 'question', 'questionAr', 'correctAnswer', 'explanation']
                  }
                }
              },
              required: [
                'titleRu',
                'titleAr',
                'descriptionRu',
                'descriptionAr',
                'contentRu',
                'transliteration',
                'contentAr',
                'vocabulary',
                'exercises'
              ]
            }
          }
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(`API error: ${data.error?.message || response.statusText}`);
    }

    const content = data.choices[0].message.content;
    const parsed = typeof content === 'string' ? JSON.parse(content) : content;
    return parsed;
  } catch (error) {
    console.error(`Failed to generate lesson for ${topic} (${level}):`, error.message);
    throw error;
  }
}

async function generateBulkLessons(totalLessons = 1000) {
  console.log(`🚀 Starting bulk lesson generation for ${totalLessons} lessons...`);
  console.log(`📚 Levels: ${CEFR_LEVELS.join(', ')}`);
  console.log(`📖 Topics: ${TOPICS.length} unique topics`);
  console.log(`🎯 Lesson Types: ${LESSON_TYPES.join(', ')}\n`);

  const generatedLessons = [];
  const lessonsPerLevel = Math.floor(totalLessons / CEFR_LEVELS.length);

  for (let levelIdx = 0; levelIdx < CEFR_LEVELS.length; levelIdx++) {
    const level = CEFR_LEVELS[levelIdx];
    console.log(`\n📍 Generating ${lessonsPerLevel} lessons for level ${level}...`);

    for (let i = 0; i < lessonsPerLevel; i++) {
      const topic = TOPICS[i % TOPICS.length];
      const lessonType = LESSON_TYPES[i % LESSON_TYPES.length];
      const lessonNumber = levelIdx * lessonsPerLevel + i + 1;

      try {
        console.log(
          `  [${lessonNumber}/${totalLessons}] Generating: ${topic} (${lessonType})...`
        );
        const lesson = await generateLessonWithLLM(topic, level, lessonType, lessonNumber);
        lesson.level = level;
        lesson.type = lessonType;
        lesson.topic = topic;
        generatedLessons.push(lesson);

        // Add small delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`  ✗ Failed to generate lesson ${lessonNumber}:`, error.message);
      }
    }
  }

  console.log(`\n✅ Generated ${generatedLessons.length} lessons successfully`);
  return generatedLessons;
}

// Run the generation
generateBulkLessons(1000)
  .then((lessons) => {
    console.log(`\n📊 Final Results:`);
    console.log(`   ✓ Generated: ${lessons.length} lessons`);
    console.log(`   📈 Ready to seed into database`);
    process.exit(0);
  })
  .catch((error) => {
    console.error('Fatal error during bulk lesson generation:', error);
    process.exit(1);
  });
