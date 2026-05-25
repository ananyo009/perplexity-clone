import {body, validationResult} from 'express-validator';


const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Validation error",
            success: false,
            err: errors.array()
        })
    }
    next();
}

const registerValidation = [
    body('username').isString().trim().notEmpty().withMessage("Username is required"),
    body('email').isEmail().trim().withMessage("Invalid email address"),
    body('password').isLength({min: 6 , max:12}).withMessage("Password must be at least 6 characters long"),
    validate
]

export default registerValidation

export const loginValidation = [
    body('email').isEmail().trim().withMessage("Invalid email address"),
    body('password').isLength({min: 6 , max:12}).withMessage("Password must be at least 6 characters long"),
    validate
]