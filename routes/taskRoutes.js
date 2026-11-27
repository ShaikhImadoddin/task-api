const express = require("express");
const router = express.Router();
const {tasks , getNextId} = require("../data/tasks");

// get /tasks retrieve all tasks
router.get("/", (req,res) => {
    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
});

// get /tasks/:id retrieve a single task by id;
router.get("/:id", (req,res) => {
    const id = parseInt(req.params.id,10);

    if(isNaN(id)){
        return res.status(400).json({
            success: false,
            message: "Task ID must be a valid number"
        });
    }

    const task = tasks.find((item) => item.id === id);

    if(!task){
        return res.status(404).json({
            success: false,
            message: `Task with ID ${id} not found`
        });
    }

    res.status(200).json({
        success: true,
        data: task
    });
});

// Post /tasks - create a new task

router.post("/" , (req,res) => {
    const {title, description , completed } = req.body;

    if(!title || typeof title  !== "string" || title.trim() === ""){
        return res.status(400).json({
            success: false,
            message: "Task title is required and must be a non-empty string."
        });
    }

    const newTask = {
        id: getNextId(),
        title: title.trim(),
        description: typeof description === "string" ? description.trim() : "",
        completed: typeof completed === "boolean" ? completed : false
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: "Task created successfully.",
        data: newTask
    });
});


module.exports = router;