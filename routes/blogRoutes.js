const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');  // Подключаем контроллер

// POST: создание блога
router.post('/blogs', blogController.createBlog);

// GET: получение всех блогов
router.get('/blogs', blogController.getAllBlogs);

// GET: получение блога по ID
router.get('/blogs/:id', blogController.getBlogById);

// PUT: обновление блога по ID
router.put('/blogs/:id', blogController.updateBlogById);

// DELETE: удаление блога по ID
router.delete('/blogs/:id', blogController.deleteBlogById);

module.exports = router;
