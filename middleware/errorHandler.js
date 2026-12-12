export function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);
    if (err.type === 'entity.parse.failed' || ['ValidationError','CastError'].includes(err.name)) return res.status(400).json({message:'Invalid request'});
    if (err.type === 'entity.too.large') return res.status(413).json({message:'Request too large'});
    console.error(err.name);
    res.status(500).json({message:'Internal Server Error'});
}
