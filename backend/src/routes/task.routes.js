const express = require('express');
const router = express.Router();

const{
    createTask,getTasks,getTaskById,updateTask,deleteTask
} = require('../controllers/task.controllers');
const {protect} = require('../middleware/auth.middleware');

router.use(protect);  //All routes below require authentication

// Every task endpoint below this line requires a valid JWT.
router.post('/', createTask);

router.get('/', getTasks);

router.get('/:id', getTaskById);

router.put('/:id', updateTask);

router.delete('/:id', deleteTask);

module.exports = router;