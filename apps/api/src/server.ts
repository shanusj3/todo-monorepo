import app from "./app";
import { connectToDatabase, disconnectFromDatabase } from "../src/config/db";


const PORT = process.env.port || 8080;

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log("connected to database");
      console.log("server running: " + PORT);
    });
  })
  .catch(() => {
    console.log("cant connect to database");
    disconnectFromDatabase();
  });