import express from 'express';

const Authrouter = express.Router();


import registerValidation from '../validator/auth.validator.js';

import { register,login , getME, logout } from '../controller/auth.controller.js';

import { verifyemail } from '../controller/auth.controller.js';

import authMiddleware from '../middleware/auth.middleware.js';

import { loginValidator } from "../validator/auth.validator.js"


Authrouter.post('/register', registerValidation, register)
Authrouter.get('/verify-email', verifyemail)
Authrouter.post('/login',loginValidator,login)
Authrouter.get('/get-me', authMiddleware, getME)
Authrouter.get("/logout",logout)


export default Authrouter;