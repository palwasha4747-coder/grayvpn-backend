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
});

async function seed() {
  await dataSource.initialize();

  await ServersSeed.run(dataSource);

  await dataSource.destroy();

  console.log("✅ Servers seeded successfully!");
}

seed().catch(console.error);