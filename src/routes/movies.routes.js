const router = require('express').Router();
const controller = require('../controllers/movies.controller');
const movies = require('../models/movies.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const validateMovie = validate(movies.validate);
const collection405 = methodNotAllowed('GET, POST');
const item405 = methodNotAllowed('GET, PUT, PATCH, DELETE');

router.route('/')
    .head(collection405)
    .get(controller.list)
    .post(validateMovie, controller.create)
    .all(collection405);

router.route('/:id')
    .head(item405)
    .get(controller.getOne)
    .put(validateMovie, controller.update)
    .patch(validateMovie, controller.update)
    .delete(controller.remove)
    .all(item405);

module.exports = router;
