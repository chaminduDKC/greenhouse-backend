import { renderToBuffer } from "@react-pdf/renderer";
import React from "react";
import CompanyDetails from "../model/CompanyDetails.js";
import InvoiceDoc from "../pdf/InvoiceDoc.js";

export const generateInvoice = async (req, res)=>{

    try {
        console.log("Came request with data: ", req.body)
        const data = req.body;
        if(!data) return res.status(400).json({msg:"Invalid invoice data"})

        const companydata = await CompanyDetails.findOne();
        if(!companydata) return res.status(400).json({msg:"Company details not configured"})

        const buffer = await renderToBuffer(
            React.createElement(InvoiceDoc, {company:companydata, invoice:data})
        )

        res.set('Content-Type', 'application/pdf');
    res.set('Content-Disposition', `inline; filename="paysheet-${data.id}.pdf"`);
    res.send(buffer);
    } catch (error) {
        console.error('PDF generation error:', error);
    res.status(500).json({ error: error.message });
    }
}