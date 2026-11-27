require("dotenv").config;
const express = require("express");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5000

app.use(express.json())

app.get("/", (req,res) => {
    res.status(200).json({
        success:true,
        message: "Osumare task management API is running"
    });
});

app.use("/tasks", taskRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});