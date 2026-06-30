import express, { Request, Response, NextFunction } from "express";
import path from "path";
import swaggerUi from "swagger-ui-express";
import { RegisterRoutes } from "../src/routes/routes";

const app = express();
app.use(express.json());

RegisterRoutes(app);

// ── Swagger docs ───────────────────────────────────────────
const swaggerJsonPath = path.join(__dirname, "../build/swagger.json");

app.get("/swagger.json", (req: Request, res: Response) => {
  res.sendFile(swaggerJsonPath);
});

app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(undefined, {
    swaggerOptions: {
      url: "/swagger.json",
    },
  }),
);

// ── Optional manual routes ─────────────────

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running:    http://localhost:${PORT}`);
  console.log(` Swagger docs:      http://localhost:${PORT}/docs`);
});
