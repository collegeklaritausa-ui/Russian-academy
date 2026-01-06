CREATE TABLE `courseLessons` (
	`id` int AUTO_INCREMENT NOT NULL,
	`courseLessonId` varchar(64) NOT NULL,
	`moduleId` varchar(64) NOT NULL,
	`titleAr` text NOT NULL,
	`titleRu` text NOT NULL,
	`contentRu` text NOT NULL,
	`contentAr` text NOT NULL,
	`transliteration` text,
	`audioUrl` text,
	`orderNum` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `courseLessons_id` PRIMARY KEY(`id`),
	CONSTRAINT `courseLessons_courseLessonId_unique` UNIQUE(`courseLessonId`)
);
--> statement-breakpoint
CREATE TABLE `courseModules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`moduleId` varchar(64) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`titleAr` text NOT NULL,
	`titleRu` text NOT NULL,
	`orderNum` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `courseModules_id` PRIMARY KEY(`id`),
	CONSTRAINT `courseModules_moduleId_unique` UNIQUE(`moduleId`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`titleAr` text NOT NULL,
	`titleRu` text NOT NULL,
	`descriptionAr` text,
	`descriptionRu` text,
	`level` varchar(8) NOT NULL,
	`category` varchar(64) NOT NULL,
	`difficulty` int NOT NULL,
	`duration` int,
	`imageUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `courses_id` PRIMARY KEY(`id`),
	CONSTRAINT `courses_courseId_unique` UNIQUE(`courseId`)
);
--> statement-breakpoint
CREATE TABLE `flashcardDecks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`deckId` varchar(64) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`titleAr` text NOT NULL,
	`titleRu` text NOT NULL,
	`descriptionAr` text,
	`cardCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `flashcardDecks_id` PRIMARY KEY(`id`),
	CONSTRAINT `flashcardDecks_deckId_unique` UNIQUE(`deckId`)
);
--> statement-breakpoint
CREATE TABLE `flashcardProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`cardId` varchar(64) NOT NULL,
	`deckId` varchar(64) NOT NULL,
	`easeFactor` int NOT NULL DEFAULT 2500,
	`interval` int NOT NULL DEFAULT 1,
	`nextReviewDate` timestamp,
	`repetitions` int NOT NULL DEFAULT 0,
	`lastReviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `flashcardProgress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `flashcards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cardId` varchar(64) NOT NULL,
	`deckId` varchar(64) NOT NULL,
	`frontRu` text NOT NULL,
	`frontTransliteration` text,
	`backAr` text NOT NULL,
	`backRu` text,
	`audioUrl` text,
	`imageUrl` text,
	`difficulty` int NOT NULL DEFAULT 1,
	`cardType` varchar(32) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `flashcards_id` PRIMARY KEY(`id`),
	CONSTRAINT `flashcards_cardId_unique` UNIQUE(`cardId`)
);
--> statement-breakpoint
CREATE TABLE `userCourseProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`progressPercentage` int NOT NULL DEFAULT 0,
	`completed` int NOT NULL DEFAULT 0,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userCourseProgress_id` PRIMARY KEY(`id`)
);
