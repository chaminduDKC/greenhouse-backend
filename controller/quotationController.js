import { renderToBuffer } from '@react-pdf/renderer';
import React from 'react';
import QuotationDoc from '../pdf/QuotationDoc.js';

export const generateQuotation = async (req, res)=>{
    console.log("Generating quotation... with data ", req.body)

    try {
    const data = req.body;
   
    const buffer = await renderToBuffer(
      React.createElement(QuotationDoc, { data })
    );
    res.set('Content-Type', 'application/pdf');
    res.set('Content-Disposition', `inline; filename="quotation-${data.id}.pdf"`);
    res.send(buffer);
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ error: err.message });
  }
}