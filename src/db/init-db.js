import knex from "knex";
import knexConfig from "../../knexfile.js";
import fs from "fs";
import path from "path";

const dbPath = path.resolve(knexConfig.development.connection.filename);
if (fs.existsSync(dbPath)) {
  console.log(`🗑️ Deleting existing database file at: ${dbPath}`);
  try {
    fs.unlinkSync(dbPath);
    console.log("✅ Existing database deleted.");
  } catch (err) {
    console.error("⚠️ Failed to delete existing database file:", err.message);
  }
}

const db = knex(knexConfig.development);

async function initializeDatabase() {
  try {
    console.log("==================================================");
    console.log(" Initializing Sri Manjunatha Sweets Database      ");
    console.log("==================================================");
    
    console.log("🔌 Connecting to SQLite and running migrations...");
    await db.migrate.latest();
    console.log("✅ Migrations applied successfully.");

    console.log("🌱 Populating seed dataset...");
    await db.seed.run();
    console.log("✅ Seed database populated successfully.");
    
    console.log("==================================================");
    console.log(" Database initialization completed successfully!  ");
    console.log("==================================================");
  } catch (error) {
    console.error("❌ Database initialization encountered an error:", error);
    process.exit(1);
  } finally {
    await db.destroy();
    process.exit(0);
  }
}

initializeDatabase();
