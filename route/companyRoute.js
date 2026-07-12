import express from "express";
import { getCompanyDetails, updateCompanyDetails } from "../controller/companyController.js";

const Router = express.Router()

Router.get('/details', getCompanyDetails)
Router.put('/details', updateCompanyDetails)


export default Router;