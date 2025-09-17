const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');

// Dummy weights for testing
const dummyWeights = {
  "Blue": {
    "10:00": [2.1, 1.9, 2.3, 2.0],
    "10:30": [1.8, 2.0, 2.2, 1.9]
  },
  "Green": {
    "10:00": [2.0, 1.8, 2.1, 2.3],
    "10:30": [2.2, 2.1, 2.0, 1.9]
  }
};

// GET weights for a specific metro
router.get('/:line/:time/weights', verifyToken, (req, res) => {
  const { line, time } = req.params;

  const lineData = dummyWeights[line];
  if (!lineData || !lineData[time]) {
    return res.status(404).json({ message: 'No data found for this line and time' });
  }

  return res.json({ line, time, weights: lineData[time] });
});

module.exports = router;
