export function up(knex) {
  return knex.schema.alterTable("products", (table) => {
    table.decimal("price_250g", 10, 2).nullable();
    table.decimal("price_500g", 10, 2).nullable();
    table.decimal("price_750g", 10, 2).nullable();
    table.decimal("price_1000g", 10, 2).nullable();
  });
}

export function down(knex) {
  return knex.schema.alterTable("products", (table) => {
    table.dropColumn("price_250g");
    table.dropColumn("price_500g");
    table.dropColumn("price_750g");
    table.dropColumn("price_1000g");
  });
}
