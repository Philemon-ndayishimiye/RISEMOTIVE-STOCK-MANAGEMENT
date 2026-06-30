import { prisma } from "../lib/prisma";

export class UserService {
  // ── Create a new user ─────────────────────────────────────
  // Checks if email already exists before creating
  static async create(data: { email: string; name?: string }) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) throw new Error("A user with this email already exists");

    return prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
      },
    });
  }

  // ── Get all users (each user comes with their posts) ──────
  static async getAll() {
    return prisma.user.findMany({
      include: { posts: true },
      orderBy: { id: "desc" },
    });
  }

  // ── Get a single user by their ID ─────────────────────────
  // Also returns all posts written by that user
  static async getById(id: number) {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { posts: true },
    });
    if (!user) throw new Error("User not found");
    return user;
  }

  // ── Update a user's name or email ─────────────────────────
  static async update(id: number, data: { name?: string; email?: string }) {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) throw new Error("User not found");

    return prisma.user.update({
      where: { id },
      data,
    });
  }

  // ── Delete a user permanently ─────────────────────────────
  // Note: delete all user's posts first or use cascade in schema
  static async delete(id: number) {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) throw new Error("User not found");

    return prisma.user.delete({ where: { id } });
  }
}
