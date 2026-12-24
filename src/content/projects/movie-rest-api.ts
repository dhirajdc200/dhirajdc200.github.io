import type { Project } from "../../types/content";

export default {
  slug: "movie-rest-api",
  title: "Movie REST API",
  summary:
    "A Node.js and Express backend with full create, read, update and delete operations, validated by a schema and stored in MongoDB.",
  category: "Software",
  type: "Academic project",
  status: "Completed",
  period: "November 2025",
  published: true,
  featured: true,
  tech: ["Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "REST", "Postman"],
  cover: { diagram: "movie-api-layers", alt: "Diagram of a request passing through the API's layers" },
  objective:
    "A fourth-semester JavaScript project: design a REST API with a clear structure, connect it to a cloud database, and handle bad input sensibly.",
  role: ["Built the whole project: routing, controllers, data model and database connection."],
  environment: [
    ["Runtime", "Node.js with ES modules"],
    ["Framework", "Express 4"],
    ["Database", "MongoDB Atlas through Mongoose"],
    ["Testing", "Postman"],
    ["Base path", "/api/movies"],
  ],
  architecture: {
    diagram: "movie-api-layers",
    alt: "An HTTP request passes through the Express router, then a controller, then a Mongoose model that validates it, and finally reaches MongoDB Atlas. The JSON response returns the same way.",
    caption: "Each layer has one job, so a change to the data model does not touch the routes.",
  },
  steps: [
    { title: "Routes", detail: "Five endpoints map each HTTP method to a single controller function." },
    { title: "Controllers", detail: "Each operation catches its own errors and returns a suitable status code, such as 201 for a created record or 400 for invalid input." },
    { title: "Model", detail: "A Mongoose schema sets required fields, allowed categories, and limits such as a rating between 0 and 10." },
    { title: "Configuration", detail: "The connection string is read from an environment variable instead of being written in the code." },
  ],
  code: [
    {
      title: "The routes",
      code: `router.post('/', createMovie);
router.get('/', getMovies);
router.get('/:id', getMovieById);
router.put('/:id', updateMovie);
router.delete('/:id', deleteMovie);`,
    },
    {
      title: "Reading one record",
      code: `export const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).json({ error: "Movie not found" });
        res.json(movie);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};`,
      note: "A missing record returns 404, separate from a server error.",
    },
  ],
  results: [
    "All five create, read, update and delete endpoints implemented.",
    "Invalid new records are rejected by the schema before they reach the database.",
  ],
  future: [
    "Return 404 when updating or deleting a record that does not exist",
    "Run schema validation on updates as well as on new records",
    "Add automated tests alongside the Postman checks",
  ],
  links: { repo: "https://github.com/dhirajdc200/MicroProject2_Dhiraj" },
} satisfies Project;
