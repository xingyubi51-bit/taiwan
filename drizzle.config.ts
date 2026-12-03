import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// 统一从环境变量读取连接串，避免把真实数据库口令写进仓库。
// 本地默认值仅用于本地 PostgreSQL（postgres/postgres@127.0.0.1:5432/app_db）。
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url:
      process.env.DATABASE_URL ??
      "postgresql://postgres:postgres@127.0.0.1:5432/app_db",
  },
});
