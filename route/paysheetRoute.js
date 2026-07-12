import express from "express";
import { generatePaysheet } from "../controller/paysheetController.js";

const router = express.Router();

router.post('/pdf', generatePaysheet)


export default router;