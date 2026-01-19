// controllers/movieController.js
const Movie = require('../models/Movie');

// @desc    Get all movies (with pagination)
// @route   GET /api/movies?page=1&limit=20
const getMovies = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const movies = await Movie.find()
            .skip(skip)
            .limit(limit)
            .select('title plot poster year imdb genres'); // Select only fields we need for list view

        const total = await Movie.countDocuments();

        res.json({
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            totalMovies: total,
            data: movies
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single movie by ID
// @route   GET /api/movies/:id
const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (movie) {
            res.json(movie);
        } else {
            res.status(404).json({ message: 'Movie not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Search movies by title
// @route   GET /api/movies/search/:query
const searchMovies = async (req, res) => {
    try {
        const keyword = req.params.query;
        // Case-insensitive regex search
        const movies = await Movie.find({
            title: { $regex: keyword, $options: 'i' }
        }).limit(20);

        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getMovies, getMovieById, searchMovies };