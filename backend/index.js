import express, { request, response } from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import { Book } from "./models/bookModel.js";
import bookRoute from "./routes/bookRoute.js";
import cors from "cors";

const app = express();

//Middleware -> parsing request body
app.use(express.json());

//Middleware -> handle CORS Policy
// Option 1 -> Allow all origins with default of cors
app.use(cors());

// Option 2 -> Allow custom origins
//app.use(
//  cors({
//    origin: "http://localhost:5173",
//    methods: ["GET", "POST", "PUT", "DELETE"],
//    allowedHeaders: ["Content-Type"],
//  })
//);

app.get("/", (request, response) => {
  console.log(request);
  return response.status(234).send("welcome");
});

app.use("/books", bookRoute);

mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("App connected to database");
    app.listen(PORT, () => {
      console.log(`App is listning to port : ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
