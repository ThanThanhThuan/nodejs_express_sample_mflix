# Mflix Backend API

A RESTful backend API built with Node.js, Express, and Mongoose that interfaces with the MongoDB Atlas sample_mflix dataset. This project provides endpoints to browse, search, and retrieve movie data from a database containing over 20,000 records.

🛠 Tech Stack

    Runtime: Node.js

    Framework: Express.js

    Database: MongoDB Atlas (Cloud)

    ODM: Mongoose

    Architecture: MVC (Model-View-Controller)

✨ Key Features

    Database Connection: Secure connection to MongoDB Atlas using Mongoose.

    Data Modeling: Mongoose schema strictly typed to match the sample_mflix dataset structure.

    Pagination: Efficiently handles large datasets by serving data in chunks (default 20 per page).

    Search Engine: Regex-based case-insensitive search functionality for movie titles.

    RESTful Endpoints: Standardized JSON responses for all API calls.

🚀 API Endpoints
1. Get All Movies (Paginated)

Fetches a list of movies with pagination support.

    Method: GET

    URL: /api/movies

    Query Params:

        page: (Optional) Page number (default: 1)

        limit: (Optional) Items per page (default: 20)

    Example: http://localhost:5000/api/movies?page=2&limit=10

2. Get Movie by ID

Fetches full details for a specific movie.

    Method: GET

    URL: /api/movies/:id

    Example: http://localhost:5000/api/movies/573a1399f29313caabce9682

3. Search Movies

Search for movies by title (partial matches allowed).

    Method: GET

    URL: /api/movies/search/:query

    Example: http://localhost:5000/api/movies/search/star%20wars

⚙️ Setup & Installation

    Clone the repository:
    code Bash

    git clone <your-repo-url>
    cd mflix-backend

    Install dependencies:
    code Bash

    npm install

    Configure Environment:
    Create a .env file in the root directory:
    code Env

    PORT=5000
    MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/sample_mflix?retryWrites=true&w=majority

    Run the Server:
    code Bash

    npm run dev
