require("dotenv").config();
const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req,res) => {
    res.status(200).json({
        success:true,
        message: "Osumare task management API is running"
    });
});

app.post("/auth/login" , (req ,res) => {
    const { username, password } = req.body || {};

    if(username === "admin" && password === "admin123"){
        const token = jwt.sign(
            { username: "admin", role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token
        });
    }

    return res.status(401).json({
        success: false,
        message: "Invalid username or password."
    });

});

app.use("/tasks", taskRoutes);

//Global error handler
app.use((err, req, res, next) => {
    if(err instanceof SyntaxError && err.status === 400 && "body" in err){
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format in request body,"
        });
    }

    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});