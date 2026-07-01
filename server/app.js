const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const db = require("./config/db");

const routineRoutes = require("./routes/routineRoutes");

const app = express();

app.use(cors());
app.use(express.json());   // <-- This line is REQUIRED

app.use("/api/routine", routineRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});