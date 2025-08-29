const { Router } = require('express');
const ctrl = require('../controllers/stats.controller');
const { authenticate } = require('../middlewares/auth');

const router = Router();

router.use(authenticate);
router.get('/overview', ctrl.overview);

module.exports = router;


