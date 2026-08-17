const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  deleteCompletedTasks,
  toggleTask,
  getTaskStats
} = require('../controllers/taskController');
const { validateTask } = require('../middleware/validationMiddleware');
const { protect } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(protect);

// Stats & bulk operations (must be before /:id routes)
router.get('/stats/summary', getTaskStats);
router.delete('/completed/all', deleteCompletedTasks);

// CRUD routes
router.route('/')
  .get(getTasks)
  .post(validateTask, createTask);

router.route('/:id')
  .get(getTask)
  .put(validateTask, updateTask)
  .delete(deleteTask);

router.patch('/:id/toggle', toggleTask);

module.exports = router;
