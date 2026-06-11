import express from 'express';
import { generateQuotation } from '../controller/quotationController.js';
import protect from '../middleware/authMiddleware.js';

const Router = express.Router();

Router.post('/pdf', protect, generateQuotation)



export default Router;