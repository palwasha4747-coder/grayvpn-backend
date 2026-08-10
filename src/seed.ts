import "dotenv/config";
import { DataSource } from "typeorm";
import { Server } from "./servers/entities/server/server";
import { ServersSeed } from "./servers/seed/servers.seed/servers.seed";

const dataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Server],
  synchronize: true,

  ssl: {
    rejectUnauthorized: false,
  },
});

async function seed() {
  try {
    await dataSource.initialize();

    console.log("✅ Connected to Render PostgreSQL");

    await ServersSeed.run(dataSource);

    console.log("✅ Servers seeded successfully!");
  } catch (error) {
    console.error("❌ Seed error:", error);
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
    }
  }
}

seed();