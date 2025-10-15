import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { Request, Response } from "express";
import "reflect-metadata";
// import { errorHandler } from "./utils/errorHandler";
// import { startCronJobs } from "./utils/cronJobs";
import { AppDataSource } from "./dataSource";
dotenv.config();

const app = express();

// startCronJobs();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
// app.use(
//   cors({
//     origin: ["https://instrumentation-rod-craft-lynn.trycloudflare.com", "https://gibraltar-aquatic-shadows-petroleum.trycloudflare.com"],
//     credentials: true,
//   })
// );

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const { PORT = 3000 } = process.env;

// app.use("/api", authRouter);
// app.use("/api/leads", leadsRouter);
// app.use("/api/attendance", attendanceRouter);
// app.use("/api/notification", notificationRouter);
// app.use("/api/clients", clientRouter);
// app.use("/api/projects", projectRouter);

app.get("/{*any}", (req: Request, res: Response) => {
  res.status(404).json({
    status: "fail",
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

// app.use(errorHandler);

AppDataSource.initialize()
  .then(async () => {
    app.listen(PORT, () => {
      console.log("Server is running on http://localhost:" + PORT);
    });
    console.log("Data Source has been initialized!");
  })
  .catch((error) => console.log(error));
