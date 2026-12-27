module.exports = function logger(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        const time = new Date(start).toISOString();
        const id = req.id.slice(0, 8);
        console.log(`[${time}] ${id} ${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`);
    });
    next();
};
