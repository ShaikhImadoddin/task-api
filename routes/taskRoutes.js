const express = require("express");
const router = express.Router();
const {tasks , getNextId} = require("../data/tasks");
const verifyToken = require("../middleware/auth");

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

// POST /tasks - create a new task
router.post("/" , verifyToken, (req,res) => {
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

// PUT /tasks/:id — Update an existing task by ID
router.put("/:id", verifyToken, (req, res) => {
    const id = parseInt(req.params.id, 10);

    if(isNaN(id)){
        return res.status(400).json({
            success: false,
            message: "Task ID must be a valid number."
        });
    }

    const task = tasks.find((item) => item.id === id);

    if(!task){
        return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found.`
        });
    }

    const { title, description, completed } = req.body || {};

    if(title !== undefined){
        if(typeof title !== "string" || title.trim() === ""){
            return res.status(400).json({
                success: false,
                message: "Task title must be a non-empty string"
            });
        }
        task.title = title.trim();
    }

    if(description !== undefined){
        if(typeof description !== "string"){
            return res.status(400).json({
                success: false,
                message: "Task description must be a string."
            });
        }
        task.description = description.trim();
    }

    if (completed !== undefined) {
        if (typeof completed !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Completed status must be a boolean (true or false)."
            });
        }
        task.completed = completed;
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully.",
        data: task
    });

});

// DELETE /tasks/:id - delete task by id
router.delete("/:id", verifyToken, (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
        return res.status(400).json({
        success: false,
        message: "Task ID must be a valid number."
        });
    }

    const taskIndex = tasks.findIndex((item) => item.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found.`
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Task deleted successfully.",
        data: deletedTask
    });
});



module.exports = router;