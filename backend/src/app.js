import express from 'express';
import cookieParser from 'cookie-parser';
import Authrouter from './routes/auth.router.js';
import cors from 'cors'
import morgan from 'morgan'

const app = express();
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(morgan("dev"))
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST','PUT', 'DELETE']
}))
app.use('/auth/user', Authrouter)

export default app;