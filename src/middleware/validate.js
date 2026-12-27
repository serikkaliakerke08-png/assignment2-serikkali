module.exports = function validate(check) {
    return (req, res, next) => {
        const details = check(req.body, req.method === 'PATCH');
        if (details.length) {
            return res.status(400).json({
                error: { status: 400, message: 'Validation failed', details }
            });
        }
        next();
    };
};
