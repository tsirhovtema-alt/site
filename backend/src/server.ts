import cookieParser from "cookie-parser";
import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { z } from "zod";

import adminRouter from "./routes/admin";
import ordersRouter from "./routes/orders";
import publicRouter from "./routes/public";
import uploadRouter from "./routes/upload";

const app = express();
const port = Number(process.env.PORT ?? 4000);

// Accept several origins: internal Next.js container + public domain
const allowedOrigins = [
  process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
  "http://frontend:3000",
];

app.use(helmet());
app.use(
  cors({
    origin: (origin, cb) => {
      // Allow requests with no origin (server-to-server / curl)
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  })
);

app.use("/api/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.use("/api/public", publicRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/admin", adminRouter);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) {
    res.status(400).json({ error: err.flatten() });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal error" });
});

app.listen(port, () => {
  console.log(`API started on ${port}`);
});
