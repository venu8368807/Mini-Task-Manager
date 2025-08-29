const { Router } = require('express');
const { body, param } = require('express-validator');
const ctrl = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middlewares/auth');

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/', ctrl.listUsers);
router.patch(
  '/:id/role',
  [param('id').isString().notEmpty(), body('role').isIn(['admin', 'member'])],
  ctrl.updateRole
);

module.exports = router;


