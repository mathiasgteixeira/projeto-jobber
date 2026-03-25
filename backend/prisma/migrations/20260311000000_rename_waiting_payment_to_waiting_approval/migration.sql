-- AlterTable: rename enum value WAITING_PAYMENT to WAITING_APPROVAL
-- Step 1: add new enum value
ALTER TABLE `Service` MODIFY COLUMN `status` ENUM('OPEN', 'IN_PROGRESS', 'WAITING_PAYMENT', 'WAITING_APPROVAL', 'COMPLETED') NOT NULL DEFAULT 'OPEN';

-- Step 2: migrate existing data
UPDATE `Service` SET `status` = 'WAITING_APPROVAL' WHERE `status` = 'WAITING_PAYMENT';

-- Step 3: remove old enum value
ALTER TABLE `Service` MODIFY COLUMN `status` ENUM('OPEN', 'IN_PROGRESS', 'WAITING_APPROVAL', 'COMPLETED') NOT NULL DEFAULT 'OPEN';
