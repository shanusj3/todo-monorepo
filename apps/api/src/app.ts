import express, { NextFunction, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
import createHttpError, { isHttpError } from "http-errors";
import appRouter from "./routes/route";



const app = express();
app.use(express.json());


const allowedOrigins = ['http://localhost:3000','http://localhost:3001', 'http://127.0.0.1:5500'];
app.use(
  cors({
    origin: (origin, callback) => {
     
      if (!origin) return callback(null, true);

     
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true, 
  })
);


app.get("/", (req, res) => {
  res.send("app running");
});

app.use("/api/v1/",appRouter)


app.use((req, res, next) => next(createHttpError(404, "Endpoint Not found")));
app.use(
  (error: unknown, _request: Request, res: Response, _next: NextFunction) => {
    let statusCode = 500;
    let errorMessage = "An Unknown Error Occurred";

    if (isHttpError(error)) {
      statusCode = error.status;
      errorMessage = error.message;
    }

    res.status(statusCode).json({ message: errorMessage });
  }
);

export default app;