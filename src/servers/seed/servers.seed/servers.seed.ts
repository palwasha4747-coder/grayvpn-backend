import { DataSource } from "typeorm";
import { Server } from "../../entities/server/server";

export class ServersSeed {
  static async run(dataSource: DataSource) {
    const repository = dataSource.getRepository(Server);

    const servers = [
      {
        name: "United States",
        country: "United States",
        city: "New York",
        ping: "12 ms",
        flag: "🇺🇸",
        status: "online",
        load: 18,
      },
      {
        name: "United Kingdom",
        country: "United Kingdom",
        city: "London",
        ping: "18 ms",
        flag: "🇬🇧",
        status: "online",
        load: 22,
      },
      {
        name: "Germany",
        country: "Germany",
        city: "Frankfurt",
        ping: "20 ms",
        flag: "🇩🇪",
        status: "online",
        load: 25,
      },
      {
        name: "Pakistan",
        country: "Pakistan",
        city: "Karachi",
        ping: "25 ms",
        flag: "🇵🇰",
        status: "online",
        load: 30,
      },
      {
        name: "Spain",
        country: "Spain",
        city: "Madrid",
        ping: "28 ms",
        flag: "🇪🇸",
        status: "online",
        load: 33,
      },
      {
        name: "South Korea",
        country: "South Korea",
        city: "Seoul",
        ping: "33 ms",
        flag: "🇰🇷",
        status: "online",
        load: 27,
      },
            {
        name: "Canada",
        country: "Canada",
        city: "Toronto",
        ping: "22 ms",
        flag: "🇨🇦",
        status: "online",
        load: 20,
      },
      {
        name: "France",
        country: "France",
        city: "Paris",
        ping: "24 ms",
        flag: "🇫🇷",
        status: "online",
        load: 21,
      },
      {
        name: "Italy",
        country: "Italy",
        city: "Rome",
        ping: "26 ms",
        flag: "🇮🇹",
        status: "online",
        load: 24,
      },
      {
        name: "Netherlands",
        country: "Netherlands",
        city: "Amsterdam",
        ping: "19 ms",
        flag: "🇳🇱",
        status: "online",
        load: 19,
      },
      {
        name: "Switzerland",
        country: "Switzerland",
        city: "Zurich",
        ping: "21 ms",
        flag: "🇨🇭",
        status: "online",
        load: 18,
      },
      {
        name: "Sweden",
        country: "Sweden",
        city: "Stockholm",
        ping: "23 ms",
        flag: "🇸🇪",
        status: "online",
        load: 22,
      },
      {
        name: "Norway",
        country: "Norway",
        city: "Oslo",
        ping: "24 ms",
        flag: "🇳🇴",
        status: "online",
        load: 23,
      },
      {
        name: "Finland",
        country: "Finland",
        city: "Helsinki",
        ping: "25 ms",
        flag: "🇫🇮",
        status: "online",
        load: 21,
      },
      {
        name: "Australia",
        country: "Australia",
        city: "Sydney",
        ping: "39 ms",
        flag: "🇦🇺",
        status: "online",
        load: 37,
      },
    ];

    await repository.save(servers);

    console.log("Servers seeded successfully");
  }
}