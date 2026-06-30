import { Get, Post, Patch, Delete, Route, Tags, Body, Path } from "tsoa";
import { UserService } from "../services/UserService";

// All routes here start with /users
@Route("users")
@Tags("Users")
export class UserController {
  // POST /users
  // Create a new user
  @Post("/")
  public async createUser(@Body() body: { email: string; name?: string }) {
    return UserService.create(body);
  }

  // GET /users
  // Get all users with their posts
  @Get("/")
  public async getAllUsers() {
    return UserService.getAll();
  }

  // GET /users/:id
  // Get one user by ID with their posts
  @Get("/{id}")
  public async getUserById(@Path() id: number) {
    return UserService.getById(id);
  }

  // PATCH /users/:id
  // Update a user's name or email
  @Patch("/{id}")
  public async updateUser(
    @Path() id: number,
    @Body() body: { name?: string; email?: string },
  ) {
    return UserService.update(id, body);
  }

  // DELETE /users/:id
  // Delete a user permanently
  @Delete("/{id}")
  public async deleteUser(@Path() id: number) {
    return UserService.delete(id);
  }
}
