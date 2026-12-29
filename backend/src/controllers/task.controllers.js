const Task = require('../models/task.model');


// CREATE TASK
exports.createTask = async (req, res) => {

    try {

        const { title, description, priority, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required'
            });
        }

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Failed to create task',
            error: error.message
        });

    }
};


// GET ALL TASKS WITH SEARCH, FILTER AND PAGINATION
exports.getTasks = async (req, res) => {

    try {

        const {  //// Get search, status, priority, page and limit from URL query parameters
            search,
            status,
            priority,
            page = 1,
            limit = 5
        } = req.query;

        const filter = {  // // Create a filter to retrieve only tasks belonging to the logged-in user
            user: req.user.id
        };

        //  // Search tasks by title using regular expressions (case-insensitive)
        if (search) {
            filter.title = {
                $regex: search,
                $options: 'i'
            };
        }

        //  Filter tasks based on their status (pending/completed)
        if (status) {
            filter.status = status;
        }

        // Filter tasks based on their priority (low/medium/high)
        if (priority) {
            filter.priority = priority;
        }

        const pageNumber = Math.max(1, Number(page) || 1); //// Ensure page number is at least 1 and use 1 as the default

        const limitNumber = Math.min(100, Math.max(1, Number(limit) || 5));  // Set the limit between 1 and 100 tasks per page

        const skip = (pageNumber - 1) * limitNumber;  // Calculate how many tasks to skip based on the current page

        const tasks = await Task.find(filter)  // Retrieve matching tasks, sort newest first, skip previous records and limit results
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNumber);

        const totalTasks = await Task.countDocuments(filter);  //// Count the total number of tasks matching the filter

        res.status(200).json({    // Send tasks along with pagination information
            success: true,
            totalTasks,
            currentPage: pageNumber,
            totalPages: Math.ceil(totalTasks / limitNumber),
            data: tasks
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Failed to fetch tasks',
            error: error.message
        });

    }
};


// GET SINGLE TASK
exports.getTaskById = async (req, res) => {

    try {

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Failed to fetch task',
            error: error.message
        });

    }
};


// UPDATE TASK
exports.updateTask = async (req, res) => {

    try {

        const allowedFields = [
            'title',
            'description',
            'status',
            'priority',
            'dueDate'
        ];

        const updates = {};

        // Loop through allowed fields and check which fields are provided in the request body
        for (const field of allowedFields) {  
            if (req.body[field] !== undefined) {  // Add the field to updates only if it was provided by the user
                updates[field] = req.body[field];
            }
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updates,
            {
                new: true,    // Return the updated document instead of the old document
                runValidators: true    // Apply schema validation rules to the updated fields
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Failed to update task',
            error: error.message
        });

    }
};


// DELETE TASK
exports.deleteTask = async (req, res) => {

    try {

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Failed to delete task',
            error: error.message
        });

    }
};