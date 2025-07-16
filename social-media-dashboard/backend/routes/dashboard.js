const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Stats = require('../models/Stats');

router.get('/', auth, async (req, res) => {
  const stats = await Stats.findAll({ where: { UserId: req.userId } });
  res.json(stats);
});

module.exports = router;
