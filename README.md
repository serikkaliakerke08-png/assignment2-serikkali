# Assignment 2 | Movies API

Akerke Serikkali • SE-2537 • Student ID last digit 2 • Variant 2 (Movies)  
Web Technologies 2 (Back End)

## Run locally

Use Node.js 22 or newer. Run these commands from the folder containing package.json.

```sh
npm install
npm start
```

Open http://localhost:3000/ or set PORT before starting. Stop with Ctrl+C.
For automatic restarts during development, use `npm run dev`.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | / | 200 API information |
| GET | /api/movies | 200 count and data |
| GET | /api/movies?genre=Romance | 200 case-insensitive genre filter |
| GET | /api/movies/:id | 200 one movie |
| POST | /api/movies | 201 created movie and Location header |
| PUT | /api/movies/:id | 200 full replacement |
| PATCH | /api/movies/:id | 200 partial update |
| DELETE | /api/movies/:id | 204 empty response |

Send JSON with Content-Type application/json. Example POST or PUT body

```json
{"title":"La La Land","genre":"Romance","year":2016,"rating":9.2}
```

As in Assignment 1, title and genre are required nonblank strings on POST and PUT.
If present, year must be an integer from 1888 through the current year and rating a number from 0 through 10.
PUT removes omitted optional fields. PATCH requires at least one editable field and preserves omitted fields.
The server manages id, createdAt and updatedAt.

Invalid input returns 400 before the ID lookup. Missing movies and unknown paths return 404.
Unsupported methods return 405 with Allow. A 500 response includes the request ID for matching server logs.

## Architecture

Request ID and logging middleware run before Express parses JSON.
The router matches the path and HTTP method and runs validation using the model rules for POST, PUT and PATCH.
The controller reads the request and calls the model, which filters or updates data in data/movies.json using asynchronous file operations.
The controller sends the HTTP status and JSON view, or an empty response for DELETE.
Express 5 forwards rejected promises to the final error handler.

## What Express replaced

- Router methods replace manual method switches and path comparisons.
- req.params.id replaces the regular expression for extracting IDs.
- req.query.genre replaces URL and searchParams parsing.
- express.json() replaces collecting chunks and parsing the request stream.
- res.status().json() replaces manual JSON serialization and response headers.
- Express 5 forwards async errors from handlers to error middleware.

## Postman

Import postman/assignment2.postman_collection.json (v2.1). Run all 13 requests in order.
POST saves movieId for the following requests. DELETE removes only the new record.
The last five requests intentionally trigger errors. Each request checks its status and X-Request-Id.

## AI usage statement

OpenAI ChatGPT (Codex) used the Assignment 1 repository and Assignment 2 brief to generate the Express implementation, sample workflows, Postman checks, Git commits and documentation, and to run local API tests.
