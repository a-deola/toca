import { sql } from "drizzle-orm";
import { Hono } from "hono";
import { swaggerUI } from "@hono/swagger-ui";
import { logger } from "hono/logger";
import { createDb } from "./db";

type Bindings = {
  DATABASE_URL: string;
};

const app = new Hono<{ Bindings: Bindings }>();

export const customLogger = (message: string, ...rest: string[]) => {
  console.log(message, ...rest);
};

app.use(logger(customLogger));

app.get("/", (c) => c.text("Hello Hono!"));

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/health/db", async (c) => {
  const databaseUrl = c.env.DATABASE_URL;
  if (!databaseUrl) {
    return c.json({ status: "error", database: "not configured" }, 503);
  }

  try {
    await createDb(databaseUrl).execute(sql`select 1`);
    return c.json({ status: "ok", database: "connected" });
  } catch (error) {
    customLogger("Database health check failed", String(error));
    return c.json({ status: "error", database: "disconnected" }, 503);
  }
});

app.get("/doc", (c) =>
  c.json({
    openapi: "3.0.0",
    info: {
      title: "Toca API",
      version: "1.0.0",
      description: "API documentation for Toca",
    },
    paths: {
      "/": {
        get: {
          summary: "API welcome",
          responses: {
            "200": { description: "Welcome message" },
          },
        },
      },
      "/health": {
        get: {
          summary: "Health check",
          responses: {
            "200": {
              description: "API is healthy",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: { status: { type: "string", example: "ok" } },
                  },
                },
              },
            },
          },
        },
      },
      "/health/db": {
        get: {
          summary: "Database health check",
          responses: {
            "200": { description: "Database is connected" },
            "503": { description: "Database is unavailable or not configured" },
          },
        },
      },
    },
  }),
);

app.get("/api", swaggerUI({ url: "/doc" }));

export default app;
