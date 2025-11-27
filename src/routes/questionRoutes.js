const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

// Question routes
router.get('/', questionController.getQuestions);
router.get('/metadata/subjects', questionController.getSubjects);
router.get('/metadata/categories', questionController.getCategories);
router.get('/:id', questionController.getQuestionById);
router.post('/', questionController.createQuestion);
router.put('/:id', questionController.updateQuestion);
router.delete('/:id', questionController.deleteQuestion);

module.exports = router;
