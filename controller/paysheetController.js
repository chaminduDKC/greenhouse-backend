import { renderToBuffer } from "@react-pdf/renderer";
import React from "react";
import PaysheetDoc from "../pdf/PaysheetDoc.js";
import CompanyDetails from "../model/CompanyDetails.js";

export const generatePaysheet = async (req, res)=>{

    try {
        console.log("Came request with data: ", req.body)
        const data = req.body;
        if(!data) return res.status(400).json({msg:"Invalid paysheet data"})

        const companydata = await CompanyDetails.findOne();
        if(!companydata) return res.status(400).json({msg:"Company details not configured"})

        const buffer = await renderToBuffer(
            React.createElement(PaysheetDoc, {company:companydata, paysheet:data})
        )

        res.set('Content-Type', 'application/pdf');
    res.set('Content-Disposition', `inline; filename="paysheet-${data.id}.pdf"`);
    res.send(buffer);
    } catch (error) {
        console.error('PDF generation error:', error);
    res.status(500).json({ error: error.message });
    }
}