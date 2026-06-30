import { prisma } from "../lib/prisma";

export class PostService {

  // ── Create a new post ─────────────────────────────────────
  // authorId links the post to an existing user
  static async create(data: {
    title: string;
    content?: string;
    published?: boolean;
    authorId: number;
  }) {
    // Make sure the author actually exists before creating the post
    const author = await prisma.user.findUnique({
      where: { id: data.authorId },
    });
    if (!author) throw new Error("Author not found — cannot create post");

    return prisma.post.create({
      data: {
        title: data.title,
        content: data.content,
        published: data.published ?? false, // defaults to draft if not specified
        authorId: data.authorId,
      },
    });
  }

  // ── Get all posts (each post includes its author info) ────
  static async getAll() {
    return prisma.post.findMany({
      include: { author: true },
      orderBy: { id: "desc" },
    });
  }

  // ── Get only published posts (public-facing) ──────────────
  static async getPublished() {
    return prisma.post.findMany({
      where: { published: true },
      include: { author: true },
      orderBy: { id: "desc" },
    });
  }

  // ── Get a single post by its ID ───────────────────────────
  static async getById(id: number) {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });
    if (!post) throw new Error("Post not found");
    return post;
  }

  // ── Get all posts written by a specific user ──────────────
  static async getByAuthor(authorId: number) {
    // First check the author exists
    const author = await prisma.user.findUnique({ where: { id: authorId } });
    if (!author) throw new Error("Author not found");

    return prisma.post.findMany({
      where: { authorId },
      orderBy: { id: "desc" },
    });
  }

  // ── Update a post's content or publish status ─────────────
  static async update(
    id: number,
    data: { title?: string; content?: string; published?: boolean }
  ) {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) throw new Error("Post not found");

    return prisma.post.update({
      where: { id },
      data,
    });
  }

  // ── Publish a post (shortcut instead of full update) ──────
  static async publish(id: number) {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) throw new Error("Post not found");
    if (post.published) throw new Error("Post is already published");

    return prisma.post.update({
      where: { id },
      data: { published: true },
    });
  }

  // ── Delete a post permanently ─────────────────────────────
  static async delete(id: number) {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) throw new Error("Post not found");

    return prisma.post.delete({ where: { id } });
  }
}