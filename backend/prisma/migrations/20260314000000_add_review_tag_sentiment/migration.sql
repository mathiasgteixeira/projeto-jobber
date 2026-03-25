-- AlterTable: add sentiment column (nullable first for existing rows)
ALTER TABLE `ReviewTag` ADD COLUMN `sentiment` ENUM('POSITIVE', 'NEGATIVE') NULL;

-- BackfillData: default existing rows to POSITIVE
UPDATE `ReviewTag` SET `sentiment` = 'POSITIVE' WHERE `sentiment` IS NULL;

-- AlterTable: make column NOT NULL now that all rows have a value
ALTER TABLE `ReviewTag` MODIFY COLUMN `sentiment` ENUM('POSITIVE', 'NEGATIVE') NOT NULL;
