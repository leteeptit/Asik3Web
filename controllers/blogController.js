const Blog = require('../models/Blog');  // Подключаем модель блога

// Создание блога
exports.createBlog = async (req, res) => {
  try {
    const { title, body, author } = req.body;
    const newBlog = new Blog({ title, body, author });
    await newBlog.save();
    res.status(201).json(newBlog);  // Возвращаем созданный блог
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Получение всех блогов
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.status(200).json(blogs);  // Возвращаем все блоги
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Получение блога по ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.status(200).json(blog);  // Возвращаем блог по ID
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Обновление блога по ID
exports.updateBlogById = async (req, res) => {
  try {
    const { title, body, author } = req.body;
    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, { title, body, author }, { new: true });
    if (!updatedBlog) return res.status(404).json({ error: 'Blog not found' });
    res.status(200).json(updatedBlog);  // Возвращаем обновленный блог
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Удаление блога по ID
exports.deleteBlogById = async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
    if (!deletedBlog) return res.status(404).json({ error: 'Blog not found' });
    res.status(200).json({ message: 'Blog deleted' });  // Возвращаем сообщение об удалении
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
