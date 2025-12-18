import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = `${process.env.DATABASE_URL}`;

// create a single instance of PrismaClient

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const shutdown = async () => {
    await prisma.$disconnect();
    process.exit(0);
};

// hadle graceful shutdown
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("beforeExit", shutdown);

export default prisma;
