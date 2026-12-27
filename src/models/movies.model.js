const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const file = path.join(__dirname, '../../data/movies.json');
const fields = ['title', 'genre', 'year', 'rating'];

function validate(body, partial) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return ['Expected a JSON object'];
    }
    const errors = [];
    if (partial && !fields.some(key => Object.hasOwn(body, key))) {
        errors.push('Provide at least one movie field');
    }
    for (const key of ['title', 'genre']) {
        if (partial && !Object.hasOwn(body, key)) continue;
        if (typeof body[key] !== 'string' || !body[key].trim()) {
            errors.push(key + ' is required and must be a non-empty string');
        }
    }
    const currentYear = new Date().getFullYear();
    if ('year' in body && (!Number.isInteger(body.year) ||
        body.year < 1888 || body.year > currentYear)) {
        errors.push('year must be an integer between 1888 and ' + currentYear);
    }
    if ('rating' in body && (typeof body.rating !== 'number' ||
        body.rating < 0 || body.rating > 10)) {
        errors.push('rating must be a number between 0 and 10');
    }
    return errors;
}

function movieFields(body) {
    const result = {};
    for (const key of fields) {
        if (Object.hasOwn(body, key)) result[key] = body[key];
    }
    return result;
}

async function readAll() {
    const movies = JSON.parse(await fs.readFile(file, 'utf8'));
    if (!Array.isArray(movies)) throw new Error('Expected an array of movies');
    return movies;
}

async function list(genre) {
    const movies = await readAll();
    if (genre === undefined) return movies;
    const filter = Array.isArray(genre) ? genre[0] : genre;
    return movies.filter(movie => movie.genre.toLowerCase() === filter.toLowerCase());
}

async function find(id) {
    const movies = await readAll();
    return movies.find(movie => movie.id === id);
}

// Serialize file changes so simultaneous requests cannot overwrite each other.
let pending = Promise.resolve();
async function change(edit) {
    const previous = pending;
    let release;
    pending = new Promise(resolve => { release = resolve; });
    await previous;
    try {
        const movies = await readAll();
        const result = edit(movies);
        if (result) {
            await fs.writeFile(file + '.tmp', JSON.stringify(movies, null, 2) + '\n');
            await fs.rename(file + '.tmp', file);
        }
        return result;
    } finally {
        release();
    }
}

async function create(body) {
    return change(movies => {
        const now = new Date().toISOString();
        const movie = { id: randomUUID(), ...movieFields(body), createdAt: now, updatedAt: now };
        movies.push(movie);
        return movie;
    });
}

async function update(id, body, partial) {
    return change(movies => {
        const index = movies.findIndex(movie => movie.id === id);
        if (index === -1) return null;
        const old = movies[index];
        const base = partial ? old : { id, createdAt: old.createdAt };
        movies[index] = { ...base, ...movieFields(body), updatedAt: new Date().toISOString() };
        return movies[index];
    });
}

async function remove(id) {
    return change(movies => {
        const index = movies.findIndex(movie => movie.id === id);
        if (index === -1) return false;
        movies.splice(index, 1);
        return true;
    });
}

module.exports = { validate, list, find, create, update, remove };
