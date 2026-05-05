import { Hono } from "hono";
import { prisma } from "../lib/prisma";

const users = new Hono();

// 一覧取得
users.get("/", async (c) => {
  const users = await prisma.user.findMany();
  return c.json(users);
});

// 1件取得
users.get("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    return c.json({ message: "User not found" }, 404);
  }

  return c.json(user);
});

export default users;