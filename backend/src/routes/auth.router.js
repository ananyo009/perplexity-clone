import express from 'express';

const Authrouter = express.Router();

import { loginValidation } from '../validator/auth.validator.js';

import registerValidation from '../validator/auth.validator.js';

import { register,login , getME } from '../controller/auth.controller.js';

import { verifyemail } from '../controller/auth.controller.js';

import authMiddleware from '../middleware/auth.middleware.js';


Authrouter.post('/register', registerValidation, register)
Authrouter.get('/verify-email', verifyemail)
Authrouter.post('/login', loginValidation, login)
Authrouter.get('/get-me', authMiddleware, getME)


export default Authrouter;