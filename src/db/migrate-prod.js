import { execSync } from "child_process";

if (process.env.DATABASE_URL) {
  console.log("🚀 DATABASE_URL detected. Running Knex migrations for production...");
  try {
    execSync("node node_modules/knex/bin/cli.js migrate:latest --env production", { stdio: "inherit" });
    console.log("✅ Production migrations completed successfully.");
  } catch (error) {
    console.error("❌ Production migrations failed:", error);
    process.exit(1);
  }
} else {
  console.log("⚠️ DATABASE_URL is not set. Skipping production migrations.");
}
