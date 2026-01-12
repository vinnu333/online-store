-- Enable RLS for products if not already enabled (it should be)
alter table products enable row level security;

-- Policy to allow authenticated users (Admin) to insert new products
create policy "Enable insert for authenticated users only"
on products for insert
with check (auth.role() = 'authenticated');

-- Policy to allow authenticated users to update their products
create policy "Enable update for authenticated users only"
on products for update
using (auth.role() = 'authenticated');

-- Policy to allow authenticated users to delete products
create policy "Enable delete for authenticated users only"
on products for delete
using (auth.role() = 'authenticated');
