const express = require('express');
const router = express.Router();
const {
  submitTest,
  getMyResults,
  getAllResults,
} = require('../controllers/resultController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, submitTest)
  .get(protect, admin, getAllResults);

router.route('/myresults')
  .get(protect, getMyResults);

module.exports = router;
