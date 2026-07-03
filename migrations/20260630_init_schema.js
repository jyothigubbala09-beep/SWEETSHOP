export function up(knex) {
  return knex.schema
    .createTable("users", (table) => {
      table.string("id").primary();
      table.string("email").nullable().unique();
      table.string("name").notNullable();
      table.string("role").notNullable().defaultTo("User"); // 'User' or 'Admin'
      table.string("phone_number").nullable().unique();
      table.string("password").nullable();
      table.boolean("is_verified").notNullable().defaultTo(false);
      table.string("otp_code").nullable();
      table.timestamp("otp_expires_at").nullable();
    })
    .createTable("products", (table) => {
      table.string("id").primary();
      table.string("name").notNullable();
      table.text("description");
      table.decimal("price", 10, 2).notNullable().defaultTo(0.00);
      table.string("category").notNullable();
      table.string("image_url");
      table.boolean("is_available").notNullable().defaultTo(true);
      table.integer("stock").notNullable().defaultTo(0);
    })
    .createTable("orders", (table) => {
      table.string("id").primary();
      table.string("customer_name").notNullable();
      table.string("customer_email").notNullable();
      table.string("phone_number").notNullable();
      table.text("shipping_address").notNullable();
      table.decimal("total_amount", 10, 2).notNullable().defaultTo(0.00);
      table.string("order_status").notNullable().defaultTo("Pending");
      table.string("payment_status").notNullable().defaultTo("Pending"); // 'Pending', 'Paid', 'Failed'
      table.string("customer_id").nullable()
        .references("id").inTable("users")
        .onDelete("SET NULL");
      table.timestamp("created_at").defaultTo(knex.fn.now());
    })
    .createTable("order_items", (table) => {
      table.string("id").primary();
      table.string("order_id").notNullable()
        .references("id").inTable("orders")
        .onDelete("CASCADE");
      table.string("product_id").notNullable()
        .references("id").inTable("products")
        .onDelete("RESTRICT");
      table.integer("quantity").notNullable().unsigned();
      table.decimal("unit_price", 10, 2).notNullable();
    })
    .createTable("payments", (table) => {
      table.string("id").primary();
      table.string("order_id").notNullable()
        .references("id").inTable("orders")
        .onDelete("CASCADE");
      table.string("payment_method").notNullable(); // 'UPI', 'Card', 'Net Banking', 'Wallet', 'COD'
      table.string("transaction_id").nullable();
      table.string("razorpay_payment_id").nullable();
      table.decimal("amount", 10, 2).notNullable();
      table.string("payment_status").notNullable().defaultTo("Pending"); // 'Pending', 'Paid', 'Failed'
      table.timestamp("created_at").defaultTo(knex.fn.now());
    })
    .createTable("notifications", (table) => {
      table.string("id").primary();
      table.string("title").notNullable();
      table.text("message").notNullable();
      table.boolean("is_read").notNullable().defaultTo(false);
      table.timestamp("created_at").defaultTo(knex.fn.now());
    });
}

export function down(knex) {
  return knex.schema
    .dropTableIfExists("notifications")
    .dropTableIfExists("payments")
    .dropTableIfExists("order_items")
    .dropTableIfExists("orders")
    .dropTableIfExists("products")
    .dropTableIfExists("users");
}
