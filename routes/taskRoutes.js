const express = require("express");
const router = express.Router();
const {tasks} = require("../data/tasks");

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

module.exports = router;