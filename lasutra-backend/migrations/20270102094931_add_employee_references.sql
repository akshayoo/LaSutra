
ALTER TABLE catalog.products 
ADD CONSTRAINT products_created_by_fkey
FOREIGN KEY (created_by)
REFERENCES iam.employees(id);

ALTER TABLE content.media_assets
ADD CONSTRAINT media_assets_uploaded_by_fkey 
FOREIGN KEY (uploaded_by)
REFERENCES iam.employees(id);
