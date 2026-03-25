-- Expand Service.description to support AI-generated texts
ALTER TABLE `Service`
  MODIFY `description` TEXT NOT NULL;
