import express, { Application, NextFunction, Request, Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { errorResponse } from "./controllers/responseController";
import authRouter from "./routers/authRouter";
import userRouter from "./routers/userRouter";
import rateLimiter from "./middlewares/rateLimiter";
import categoryRouter from "./routers/categoryRouter";
import productRouter from "./routers/productRouter";
import mediaRouter from "./routers/mediaRouter";
import { BASE_URL } from "./libs/secret";

const app: Application = express();

app.use(cors({ origin: BASE_URL, credentials: true }))
app.use(cookieParser());
// // Middleware to parse URL-encoded data (from standard HTML forms)
// app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/static', express.static('public')); // Serve static files


// <!-- Routes -->
app.get("/", (req, res) => {
  res.send("What's up, buddy!");
});
app.use("/api/auth", rateLimiter, authRouter);
app.use("/api/users", userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/products", productRouter);
app.use("/api/media", mediaRouter);


// <!-- Invalid route -->
app.all('*', (req, res) => {
  res.send('Requested resource not found!')
});

// <!-- Global Error Handling Middleware -->
app.use((err: any, req: Request, res: Response, next: NextFunction): any => {
  // <!-- Media file size error -->
  if (err.code === "LIMIT_FILE_SIZE") {
    return errorResponse(res, {
      statusCode: 400,
      message: "File too large (max size: image 1MB, video 2MB)",
    });
  }

  return errorResponse(res, {
    statusCode: err.status,
    message: err.message,
  });
});

export default app;