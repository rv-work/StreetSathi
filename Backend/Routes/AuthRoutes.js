import express from 'express';
import { Login, Signup } from '../Controllers/AuthControllers.js';

const authRouter = express.Router();

authRouter.post('/signup', Signup);
authRouter.post('/login', Login);

export default authRouter;
