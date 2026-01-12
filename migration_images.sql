-- Add images column to products table
alter table products add column images text[] default array[]::text[];

-- Update RLS to ensure new column is covered (if policies were column-specific, but yours were table-wide so this is just a comment)
-- Policies in your setup are: "on products for update using (auth.role() = 'authenticated')" which covers all columns.

-- Optional: auto-populate images from image_url for existing products
update products set images = array[image_url] where image_url is not null;
