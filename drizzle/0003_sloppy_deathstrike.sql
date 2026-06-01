CREATE TABLE `career_applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(50),
	`position` varchar(255) NOT NULL,
	`department` varchar(100),
	`experience` varchar(50),
	`coverLetter` text,
	`resumeUrl` text,
	`linkedinUrl` varchar(500),
	`status` enum('pending','reviewed','shortlisted','rejected','hired') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `career_applications_id` PRIMARY KEY(`id`)
);
