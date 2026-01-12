-- Update all products to have stock of 10 if they are currently 0
update products set stock = 10 where stock = 0 or stock is null;

-- Make sure default is not 0 for future if relying on DB default (though app handles this)
alter table products alter column stock set default 1;
