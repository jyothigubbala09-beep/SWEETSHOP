export function up(knex) {
  return knex.schema.createTable("wishlist_items", (table) => {
    table.string("id").primary();
    table.string("customer_email").notNullable().index();
    table.string("product_id").notNullable()
      .references("id").inTable("products")
      .onDelete("CASCADE");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.unique(["customer_email", "product_id"]);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("wishlist_items");
}
