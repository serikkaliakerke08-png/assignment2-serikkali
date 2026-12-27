const movies = require('../models/movies.model');

function info(req, res) {
    res.json({ data: {
        fullName: 'Akerke Serikkali',
        group: 'SE-2537',
        variant: 2,
        resource: 'Movies',
        endpoints: [
            'GET /', 'GET /api/movies', 'GET /api/movies?genre=Romance',
            'GET /api/movies/:id', 'POST /api/movies', 'PUT /api/movies/:id',
            'PATCH /api/movies/:id', 'DELETE /api/movies/:id'
        ]
    } });
}

function missing(res) {
    return res.status(404).json({ error: { status: 404, message: 'Movie not found' } });
}

async function list(req, res) {
    const data = await movies.list(req.query.genre);
    res.json({ count: data.length, data });
}

async function getOne(req, res) {
    const data = await movies.find(req.params.id);
    if (!data) return missing(res);
    res.json({ data });
}

async function create(req, res) {
    const data = await movies.create(req.body);
    res.set('Location', '/api/movies/' + data.id).status(201).json({ data });
}

async function update(req, res) {
    const data = await movies.update(req.params.id, req.body, req.method === 'PATCH');
    if (!data) return missing(res);
    res.json({ data });
}

async function remove(req, res) {
    const deleted = await movies.remove(req.params.id);
    if (!deleted) return missing(res);
    res.status(204).end();
}

module.exports = { info, list, getOne, create, update, remove };
