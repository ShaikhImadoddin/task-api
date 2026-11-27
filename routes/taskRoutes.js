const express = require("express");
const router = express.Router();
const {tasks} = require("../data/tasks");

router.get("/", (req,res) => {
    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
});

module.exports = router;