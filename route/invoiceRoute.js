import express from "express";
import { generateInvoice } from "../controller/invoiceController.js";

const router = express.Router();

router.post('/pdf', generateInvoice)


export default router;