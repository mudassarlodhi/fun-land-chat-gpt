import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
const port = process.env.PORT || 3000;

dotenv.config();
const app = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});
