Alter Table customer
Add COLUMN profile_image_id VARCHAR(36);

ALTER TABLE customer
ADD CONSTRAINT unique_profile_image_id_unique
UNIQUE (profile_image_id);