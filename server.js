require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');

const app = express();

app.use(express.static('public'));

const blogRoutes = require('./routes/blogRoutes'); //

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const DB_URI = process.env.MONGO_URI;
const PORT = 3000;

mongoose.connect(DB_URI)
    .then(() => {
        console.log("Connected to MongoDB");
        app.use('/api', blogRoutes); //

        // Добавляем маршрут для корня
    app.get('/', (req, res) => {
      res.send('Welcome to the Blog API!');
    });

        app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
    })
    .catch(err => console.error("Database connection error:", err));