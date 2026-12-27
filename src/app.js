const express = require('express');
const moviesRouter = require('./routes/movies.routes');
const { info } = require('./controllers/movies.controller');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(requestId);
app.use(logger);
app.use(express.json());

const root405 = methodNotAllowed('GET');
app.route('/').head(root405).get(info).all(root405);
app.use('/api/movies', moviesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
