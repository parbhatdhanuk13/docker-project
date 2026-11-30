const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { connectToDatabase } = require("./db/database");
const { seedUsers } = require("./seed/seedData");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174","http://localhost:4173"], // Add the allowed origins here
  }),
);

app.use(express.json());
app.use("/api", require("./routes/users"));

const startServer = async () => {
  try {
    await connectToDatabase();
    await seedUsers()
    app.listen(PORT,"0.0.0.0", () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    process.exit(1);
  }
};

startServer();
