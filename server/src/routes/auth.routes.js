const { Router } = require('express');
const { body } = require('express-validator');
const ctrl = require('../controllers/auth.controller');

const router = Router();

router.post(
  '/register',
  [body('name').isString().isLength({ min: 2 }), body('email').isEmail(), body('password').isLength({ min: 6 })],
  ctrl.register
);
router.post('/login', [body('email').isEmail(), body('password').isLength({ min: 6 })], ctrl.login);
router.post('/logout', ctrl.logout);

module.exports = router;


