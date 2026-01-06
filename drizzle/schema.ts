import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Curriculum structure tables
export const units = mysqlTable("units", {
  id: int("id").autoincrement().primaryKey(),
  unitId: varchar("unitId", { length: 64 }).notNull().unique(),
  titleAr: text("titleAr").notNull(),
  titleRu: text("titleRu").notNull(),
  descriptionAr: text("descriptionAr"),
  orderNum: int("orderNum").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const lessons = mysqlTable("lessons", {
  id: int("id").autoincrement().primaryKey(),
  lessonId: varchar("lessonId", { length: 64 }).notNull().unique(),
  unitId: varchar("unitId", { length: 64 }).notNull(),
  titleAr: text("titleAr").notNull(),
  titleRu: text("titleRu").notNull(),
  orderNum: int("orderNum").notNull(),
  contentType: varchar("contentType", { length: 32 }).notNull(), // vocabulary, grammar, alphabet
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const vocabulary = mysqlTable("vocabulary", {
  id: int("id").autoincrement().primaryKey(),
  lessonId: varchar("lessonId", { length: 64 }).notNull(),
  russian: text("russian").notNull(),
  transliteration: text("transliteration").notNull(),
  arabicTranslation: text("arabicTranslation").notNull(),
  audioUrl: text("audioUrl"),
  imageUrl: text("imageUrl"),
  orderNum: int("orderNum").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const exercises = mysqlTable("exercises", {
  id: int("id").autoincrement().primaryKey(),
  exerciseId: varchar("exerciseId", { length: 64 }).notNull().unique(),
  lessonId: varchar("lessonId", { length: 64 }).notNull(),
  exerciseType: varchar("exerciseType", { length: 32 }).notNull(), // listen_repeat, matching, sentence_construction
  titleAr: text("titleAr").notNull(),
  descriptionAr: text("descriptionAr"),
  contentJson: text("contentJson").notNull(), // JSON with exercise-specific data
  orderNum: int("orderNum").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const userProgress = mysqlTable("userProgress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: varchar("lessonId", { length: 64 }).notNull(),
  completed: int("completed").default(0).notNull(), // 0 or 1
  progressPercentage: int("progressPercentage").default(0).notNull(),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const exerciseResults = mysqlTable("exerciseResults", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  exerciseId: varchar("exerciseId", { length: 64 }).notNull(),
  score: int("score").notNull(),
  totalPoints: int("totalPoints").notNull(),
  attempts: int("attempts").default(1).notNull(),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
});

// Course structure tables for 10,000 courses
export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  courseId: varchar("courseId", { length: 64 }).notNull().unique(),
  titleAr: text("titleAr").notNull(),
  titleRu: text("titleRu").notNull(),
  descriptionAr: text("descriptionAr"),
  descriptionRu: text("descriptionRu"),
  level: varchar("level", { length: 8 }).notNull(), // A1, A2, B1, B2, C1, C2
  category: varchar("category", { length: 64 }).notNull(), // topic category
  difficulty: int("difficulty").notNull(), // 1-10 scale
  duration: int("duration"), // minutes
  imageUrl: text("imageUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const courseModules = mysqlTable("courseModules", {
  id: int("id").autoincrement().primaryKey(),
  moduleId: varchar("moduleId", { length: 64 }).notNull().unique(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  titleAr: text("titleAr").notNull(),
  titleRu: text("titleRu").notNull(),
  orderNum: int("orderNum").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const courseLessons = mysqlTable("courseLessons", {
  id: int("id").autoincrement().primaryKey(),
  courseLessonId: varchar("courseLessonId", { length: 64 }).notNull().unique(),
  moduleId: varchar("moduleId", { length: 64 }).notNull(),
  titleAr: text("titleAr").notNull(),
  titleRu: text("titleRu").notNull(),
  contentRu: text("contentRu").notNull(),
  contentAr: text("contentAr").notNull(),
  transliteration: text("transliteration"),
  audioUrl: text("audioUrl"),
  orderNum: int("orderNum").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Flashcard tables
export const flashcardDecks = mysqlTable("flashcardDecks", {
  id: int("id").autoincrement().primaryKey(),
  deckId: varchar("deckId", { length: 64 }).notNull().unique(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  titleAr: text("titleAr").notNull(),
  titleRu: text("titleRu").notNull(),
  descriptionAr: text("descriptionAr"),
  cardCount: int("cardCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const flashcards = mysqlTable("flashcards", {
  id: int("id").autoincrement().primaryKey(),
  cardId: varchar("cardId", { length: 64 }).notNull().unique(),
  deckId: varchar("deckId", { length: 64 }).notNull(),
  frontRu: text("frontRu").notNull(), // Russian side
  frontTransliteration: text("frontTransliteration"),
  backAr: text("backAr").notNull(), // Arabic translation
  backRu: text("backRu"), // Russian explanation
  audioUrl: text("audioUrl"),
  imageUrl: text("imageUrl"),
  difficulty: int("difficulty").default(1).notNull(), // 1-5 scale
  cardType: varchar("cardType", { length: 32 }).notNull(), // vocabulary, grammar, phrase
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const flashcardProgress = mysqlTable("flashcardProgress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  cardId: varchar("cardId", { length: 64 }).notNull(),
  deckId: varchar("deckId", { length: 64 }).notNull(),
  easeFactor: int("easeFactor").default(2500).notNull(), // SM-2 algorithm
  interval: int("interval").default(1).notNull(), // days
  nextReviewDate: timestamp("nextReviewDate"),
  repetitions: int("repetitions").default(0).notNull(),
  lastReviewedAt: timestamp("lastReviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const userCourseProgress = mysqlTable("userCourseProgress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  progressPercentage: int("progressPercentage").default(0).notNull(),
  completed: int("completed").default(0).notNull(),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Type exports
export type Unit = typeof units.$inferSelect;
export type InsertUnit = typeof units.$inferInsert;

export type Lesson = typeof lessons.$inferSelect;
export type InsertLesson = typeof lessons.$inferInsert;

export type Vocabulary = typeof vocabulary.$inferSelect;
export type InsertVocabulary = typeof vocabulary.$inferInsert;

export type Exercise = typeof exercises.$inferSelect;
export type InsertExercise = typeof exercises.$inferInsert;

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

export type ExerciseResult = typeof exerciseResults.$inferSelect;
export type InsertExerciseResult = typeof exerciseResults.$inferInsert;

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

export type CourseModule = typeof courseModules.$inferSelect;
export type InsertCourseModule = typeof courseModules.$inferInsert;

export type CourseLesson = typeof courseLessons.$inferSelect;
export type InsertCourseLesson = typeof courseLessons.$inferInsert;

export type FlashcardDeck = typeof flashcardDecks.$inferSelect;
export type InsertFlashcardDeck = typeof flashcardDecks.$inferInsert;

export type Flashcard = typeof flashcards.$inferSelect;
export type InsertFlashcard = typeof flashcards.$inferInsert;

export type FlashcardProgress = typeof flashcardProgress.$inferSelect;
export type InsertFlashcardProgress = typeof flashcardProgress.$inferInsert;

export type UserCourseProgress = typeof userCourseProgress.$inferSelect;
export type InsertUserCourseProgress = typeof userCourseProgress.$inferInsert;
