import {body, validationResult} from 'express-validator';
export function validateTask(req, res, next) {
    const allowed = ['title', 'description', 'isCompleted', 'dueDate'];
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body) || !Object.keys(req.body).length || Object.keys(req.body).some(k => !allowed.includes(k))) {
        return res.status(400).json({message: 'Invalid task body'});
    }
    next();
}
export const rules = [
    body('title').if((v, {req}) => req.method === 'POST' || v !== undefined).isString().bail().trim().isLength({min:1,max:100}),
    body('description').optional().isString(),
    body('isCompleted').optional().custom(v => typeof v === 'boolean'),
    body('dueDate').optional({values:'null'}).isString().bail().isISO8601({strict:true})
];
export function checkResults(req,res,next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({message:'Invalid task data', errors:errors.array()});
    next();
}
