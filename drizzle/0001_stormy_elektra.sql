CREATE TABLE `exerciseResults` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`exerciseId` varchar(64) NOT NULL,
	`score` int NOT NULL,
	`totalPoints` int NOT NULL,
	`attempts` int NOT NULL DEFAULT 1,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `exerciseResults_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `exercises` (
	`id` int AUTO_INCREMENT NOT NULL,
	`exerciseId` varchar(64) NOT NULL,
	`lessonId` varchar(64) NOT NULL,
	`exerciseType` varchar(32) NOT NULL,
	`titleAr` text NOT NULL,
	`descriptionAr` text,
	`contentJson` text NOT NULL,
	`orderNum` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `exercises_id` PRIMARY KEY(`id`),
	CONSTRAINT `exercises_exerciseId_unique` UNIQUE(`exerciseId`)
);
--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lessonId` varchar(64) NOT NULL,
	`unitId` varchar(64) NOT NULL,
	`titleAr` text NOT NULL,
	`titleRu` text NOT NULL,
	`orderNum` int NOT NULL,
	`contentType` varchar(32) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lessons_id` PRIMARY KEY(`id`),
	CONSTRAINT `lessons_lessonId_unique` UNIQUE(`lessonId`)
);
--> statement-breakpoint
CREATE TABLE `units` (
	`id` int AUTO_INCREMENT NOT NULL,
	`unitId` varchar(64) NOT NULL,
	`titleAr` text NOT NULL,
	`titleRu` text NOT NULL,
	`descriptionAr` text,
	`orderNum` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `units_id` PRIMARY KEY(`id`),
	CONSTRAINT `units_unitId_unique` UNIQUE(`unitId`)
);
--> statement-breakpoint
CREATE TABLE `userProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` varchar(64) NOT NULL,
	`completed` int NOT NULL DEFAULT 0,
	`progressPercentage` int NOT NULL DEFAULT 0,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userProgress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vocabulary` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lessonId` varchar(64) NOT NULL,
	`russian` text NOT NULL,
	`transliteration` text NOT NULL,
	`arabicTranslation` text NOT NULL,
	`audioUrl` text,
	`imageUrl` text,
	`orderNum` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vocabulary_id` PRIMARY KEY(`id`)
);
