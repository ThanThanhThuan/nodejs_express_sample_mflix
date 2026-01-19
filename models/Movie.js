// models/Movie.js
const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    plot: String,
    genres: [String],
    runtime: Number,
    cast: [String],
    poster: String,
    fullplot: String,
    languages: [String],
    released: Date,
    directors: [String],
    rated: String,
    awards: {
        wins: Number,
        nominations: Number,
        text: String
    },
    year: Number,
    imdb: {
        rating: Number,
        votes: Number,
        id: Number
    },
    countries: [String],
    type: String,
    tomatoes: {
        viewer: { rating: Number, numReviews: Number, meter: Number },
        fresh: Number,
        critic: { rating: Number, numReviews: Number, meter: Number },
        rotten: Number,
        lastUpdated: Date
    }
}, {
    // CRITICAL: Force collection name to match Atlas exactly
    collection: 'movies'
});

module.exports = mongoose.model('Movie', MovieSchema);