import { Get, Post, Patch, Delete, Route, Tags, Body, Path } from "tsoa";
import { PostService } from "../services/PostService";

// All routes here start with /posts
@Route("posts")
@Tags("Posts")
export class PostController {
  // POST /posts
  // Create a new post (must provide authorId)
  @Post("/")
  public async createPost(
    @Body()
    body: {
      title: string;
      content?: string;
      published?: boolean;
      authorId: number;
    },
  ) {
    return PostService.create(body);
  }

  // GET /posts
  // Get all posts (drafts + published) with author info
  @Get("/")
  public async getAllPosts() {
    return PostService.getAll();
  }

  // GET /posts/published
  // Get only published posts (for public display)
  @Get("/published")
  public async getPublishedPosts() {
    return PostService.getPublished();
  }

  // GET /posts/:id
  // Get one post by ID with author info
  @Get("/{id}")
  public async getPostById(@Path() id: number) {
    return PostService.getById(id);
  }

  // GET /posts/by-author/:authorId
  // Get all posts written by a specific user
  @Get("/by-author/{authorId}")
  public async getPostsByAuthor(@Path() authorId: number) {
    return PostService.getByAuthor(authorId);
  }

  // PATCH /posts/:id
  // Update title, content, or published status
  @Patch("/{id}")
  public async updatePost(
    @Path() id: number,
    @Body() body: { title?: string; content?: string; published?: boolean },
  ) {
    return PostService.update(id, body);
  }

  // PATCH /posts/:id/publish
  // Shortcut to publish a draft post
  @Patch("/{id}/publish")
  public async publishPost(@Path() id: number) {
    return PostService.publish(id);
  }

  // DELETE /posts/:id
  // Delete a post permanently
  @Delete("/{id}")
  public async deletePost(@Path() id: number) {
    return PostService.delete(id);
  }
}
