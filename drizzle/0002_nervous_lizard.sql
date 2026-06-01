CREATE TABLE `activity_log` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`action` varchar(100) NOT NULL,
	`entityType` varchar(50),
	`entityId` int,
	`description` text,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activity_log_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ai_chats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sessionId` varchar(64) NOT NULL,
	`role` enum('user','assistant','system') NOT NULL,
	`content` text NOT NULL,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ai_chats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ai_insights` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` enum('market_forecast','demand_prediction','supplier_analysis','risk_assessment','trade_recommendation') NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`data` json,
	`commodity` varchar(255),
	`confidence` decimal(5,2),
	`validUntil` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ai_insights_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `buyers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`companyName` varchar(255) NOT NULL,
	`contactName` varchar(255),
	`email` varchar(320),
	`phone` varchar(32),
	`country` varchar(100),
	`city` varchar(100),
	`address` text,
	`industry` varchar(100),
	`requirements` json,
	`creditLimit` decimal(15,2) DEFAULT '0.00',
	`paymentTerms` varchar(100),
	`totalOrders` int DEFAULT 0,
	`status` enum('active','pending','suspended') NOT NULL DEFAULT 'pending',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `buyers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `commodities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(100) NOT NULL,
	`subcategory` varchar(100),
	`unit` varchar(50) NOT NULL DEFAULT 'MT',
	`description` text,
	`specifications` json,
	`imageUrl` text,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `commodities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`type` enum('invoice','bill_of_lading','certificate','contract','packing_list','inspection_report','lc','insurance','customs','other') NOT NULL DEFAULT 'other',
	`fileUrl` text NOT NULL,
	`fileKey` varchar(512),
	`mimeType` varchar(100),
	`fileSize` int,
	`orderId` int,
	`rfqId` int,
	`supplierId` int,
	`buyerId` int,
	`aiExtractedData` json,
	`aiSummary` text,
	`status` enum('pending','processing','processed','failed') NOT NULL DEFAULT 'pending',
	`uploadedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inventory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`commodityId` int,
	`commodityName` varchar(255) NOT NULL,
	`warehouse` varchar(255),
	`location` varchar(255),
	`quantity` decimal(15,2) NOT NULL,
	`unit` varchar(50) NOT NULL DEFAULT 'MT',
	`costPerUnit` decimal(15,2),
	`currency` varchar(10) DEFAULT 'USD',
	`grade` varchar(100),
	`lotNumber` varchar(100),
	`status` enum('available','reserved','in_transit','sold') NOT NULL DEFAULT 'available',
	`lastUpdated` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `inventory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `market_alerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`commodity` varchar(255) NOT NULL,
	`alertType` enum('price_above','price_below','news','supply_change') NOT NULL,
	`threshold` decimal(15,2),
	`currency` varchar(10) DEFAULT 'USD',
	`isActive` int NOT NULL DEFAULT 1,
	`lastTriggered` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `market_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderNumber` varchar(32) NOT NULL,
	`rfqId` int,
	`buyerId` int,
	`supplierId` int,
	`commodityId` int,
	`commodityName` varchar(255) NOT NULL,
	`quantity` decimal(15,2) NOT NULL,
	`unit` varchar(50) NOT NULL DEFAULT 'MT',
	`pricePerUnit` decimal(15,2) NOT NULL,
	`currency` varchar(10) DEFAULT 'USD',
	`totalAmount` decimal(15,2) NOT NULL,
	`deliveryTerms` varchar(50),
	`originPort` varchar(255),
	`destinationPort` varchar(255),
	`status` enum('pending','confirmed','processing','shipped','in_transit','delivered','completed','cancelled') NOT NULL DEFAULT 'pending',
	`paymentStatus` enum('unpaid','partial','paid','overdue') NOT NULL DEFAULT 'unpaid',
	`paymentTerms` varchar(100),
	`estimatedDelivery` timestamp,
	`actualDelivery` timestamp,
	`trackingInfo` json,
	`notes` text,
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_orderNumber_unique` UNIQUE(`orderNumber`)
);
--> statement-breakpoint
CREATE TABLE `quotations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`rfqId` int NOT NULL,
	`supplierId` int NOT NULL,
	`pricePerUnit` decimal(15,2) NOT NULL,
	`currency` varchar(10) DEFAULT 'USD',
	`totalAmount` decimal(15,2),
	`deliveryDays` int,
	`validUntil` timestamp,
	`terms` text,
	`status` enum('submitted','under_review','accepted','rejected','expired') NOT NULL DEFAULT 'submitted',
	`aiScore` decimal(5,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quotations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rfqs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`rfqNumber` varchar(32) NOT NULL,
	`buyerId` int,
	`commodityId` int,
	`commodityName` varchar(255) NOT NULL,
	`quantity` decimal(15,2) NOT NULL,
	`unit` varchar(50) NOT NULL DEFAULT 'MT',
	`targetPrice` decimal(15,2),
	`currency` varchar(10) DEFAULT 'USD',
	`deliveryTerms` varchar(50),
	`destinationPort` varchar(255),
	`requiredDate` timestamp,
	`specifications` json,
	`status` enum('draft','open','quoted','negotiating','awarded','closed','cancelled') NOT NULL DEFAULT 'draft',
	`aiRecommendation` text,
	`assignedTo` int,
	`notes` text,
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `rfqs_id` PRIMARY KEY(`id`),
	CONSTRAINT `rfqs_rfqNumber_unique` UNIQUE(`rfqNumber`)
);
--> statement-breakpoint
CREATE TABLE `shipments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`shipmentNumber` varchar(64),
	`vesselName` varchar(255),
	`blNumber` varchar(100),
	`containerNumber` varchar(100),
	`originPort` varchar(255),
	`destinationPort` varchar(255),
	`etd` timestamp,
	`eta` timestamp,
	`actualDeparture` timestamp,
	`actualArrival` timestamp,
	`status` enum('booked','loaded','in_transit','at_port','customs','delivered') NOT NULL DEFAULT 'booked',
	`documents` json,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `shipments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `suppliers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`companyName` varchar(255) NOT NULL,
	`contactName` varchar(255),
	`email` varchar(320),
	`phone` varchar(32),
	`country` varchar(100),
	`city` varchar(100),
	`address` text,
	`commodities` json,
	`certifications` json,
	`rating` decimal(3,2) DEFAULT '0.00',
	`totalOrders` int DEFAULT 0,
	`status` enum('active','pending','suspended','blacklisted') NOT NULL DEFAULT 'pending',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `suppliers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `platformRole` enum('admin','manager','procurement','sales','supplier','buyer') DEFAULT 'buyer';--> statement-breakpoint
ALTER TABLE `users` ADD `company` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(32);--> statement-breakpoint
ALTER TABLE `users` ADD `country` varchar(100);--> statement-breakpoint
ALTER TABLE `users` ADD `avatarUrl` text;--> statement-breakpoint
ALTER TABLE `users` ADD `isActive` int DEFAULT 1 NOT NULL;