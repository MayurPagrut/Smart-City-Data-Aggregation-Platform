import express from "express";
import dotenv from "dotenv";
import cityRoutes from "./routes/cityRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api", cityRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
