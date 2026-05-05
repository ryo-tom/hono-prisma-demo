// prisma/seed.ts
import { prisma } from "../src/lib/prisma";

async function main() {
  const alice = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice@example.com",
      posts: {
        create: [
          { title: "Hello World", body: "はじめての投稿です" },
          { title: "Hono is great", body: "HonoとPrismaを使ってみました" },
        ],
      },
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: "Bob",
      email: "bob@example.com",
      posts: {
        create: [{ title: "Prisma 7", body: "Prisma 7を試しています" }],
      },
    },
  });

  console.log({ alice, bob });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());