const { Router } = require('express');
const { body, param, query } = require('express-validator');
const ctrl = require('../controllers/task.controller');
const { authenticate } = require('../middlewares/auth');

const router = Router();

router.use(authenticate);

router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
], ctrl.listTasks);

router.post(
  '/',
  [
    body('title').isString().isLength({ min: 1 }),
    body('status').optional().isIn(['todo', 'in-progress', 'done']),
    body('priority').optional().isIn(['low', 'medium', 'high']),
  ],
  ctrl.createTask
);

router.get('/:id', [param('id').isString().notEmpty()], ctrl.getTask);
router.patch('/:id', [param('id').isString().notEmpty()], ctrl.updateTask);
router.delete('/:id', [param('id').isString().notEmpty()], ctrl.deleteTask);

module.exports = router;


