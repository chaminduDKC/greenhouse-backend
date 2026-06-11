// pdf/QuotationDoc.js
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const GREEN = '#345526';
const BLUE = '#005C6F';
const MID_GREEN = '#537a41';
const LIGHT_GREEN = '#e8f5e2';



const styles = StyleSheet.create({
  page: { fontFamily: 'Helvetica', fontSize: 9, padding: '30 40', color: '#222' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  companyName: { fontSize: 20, fontFamily: 'Helvetica-Bold', color: BLUE },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  metaLabel: { fontFamily: 'Helvetica-Bold' },
  tableHeader: { flexDirection: 'row', backgroundColor: GREEN },
  tableHeaderCell: { color: '#fff', fontFamily: 'Helvetica-Bold', padding: '5 6', fontSize: 8.5 },
  tableRow: { flexDirection: 'row', borderBottom: '0.5 solid #ccc' },
  tableRowAlt: { flexDirection: 'row', borderBottom: '0.5 solid #ccc', backgroundColor: '#f9f9f9' },
  cell: { padding: '4 6', fontSize: 8.5 },
  colNo:    { width: 28 },
  colDesc:  { flex: 1 },
  colQty:   { width: 50, textAlign: 'center' },
  colPrice: { width: 65, textAlign: 'right' },
  colLabor: { width: 65, textAlign: 'right' },
  colTotal: { width: 65, textAlign: 'right' },
  totalRow: { flexDirection: 'row', backgroundColor: GREEN },
  transportRow: { flexDirection: 'row', backgroundColor: MID_GREEN , color:"#000000"},
  totalLabel: { flex: 1, padding: '5 6', color: '#fff', fontFamily: 'Helvetica-Bold' },
  totalValue: { width: 65, padding: '5 6', color: '#fff', fontFamily: 'Helvetica-Bold', textAlign: 'right' },
  thankYouBox: { marginTop: 14, backgroundColor: LIGHT_GREEN, border: '1 solid #a8d5a2', borderRadius: 3, padding: '10 14', alignItems: 'center' },
  thankYouText: { fontSize: 8.5, textAlign: 'center', color: '#2d4a2d', lineHeight: 1.6 },
  thankYouBold: { fontFamily: 'Helvetica-Bold', fontSize: 8.5, textAlign: 'center', color: '#2d4a2d' },
});

const e = React.createElement;

const TableRow = (item, i) =>
  e(View, { key: item.id, style: i % 2 === 0 ? styles.tableRow : styles.tableRowAlt },
    e(Text, { style: [styles.cell, styles.colNo] }, String(i + 1)),
    e(Text, { style: [styles.cell, styles.colDesc] }, item.item_name),
    e(Text, { style: [styles.cell, styles.colQty] }, String(item.quantity)),
    e(Text, { style: [styles.cell, styles.colPrice] }, item.unit_price.toLocaleString()),
    // e(Text, { style: [styles.cell, styles.colLabor] }, item.labor_cost > 0 ? item.labor_cost.toLocaleString() : '-'),
    e(Text, { style: [styles.cell, styles.colTotal] }, item.line_total.toLocaleString()),
  );

const QuotationDoc = ({ data }) =>
  e(Document, null,
    e(Page, { size: 'A4', style: styles.page },

      // Header
      e(View, { style: styles.header },
        e(View, null,
          e(Text, { style: styles.companyName }, 'SOUTHERNGREENHOUSE'),
          e(Text, { style: { fontSize: 8, color: '#555' } }, 'Quotation'),
        ),
        e(View, { style: { textAlign: 'right' } },
          e(Text, { style: { fontSize: 8, color: '#555', textAlign: 'right' } }, `Status: ${data.status?.toUpperCase()}`),
          e(Text, { style: { fontSize: 8, color: '#555', marginTop: 2 } }, `Valid until: ${data.valid_until}`),
          e(Text, { style: { fontSize: 8, color: '#555', marginTop: 2 } }, `Date: ${data.created_at?.slice(0, 10)}`),
        ),
      ),

      // Meta
      e(View, { style: styles.metaRow },
        e(Text, null, e(Text, { style: styles.metaLabel }, 'Client: '), data.client_name),
        e(Text, null, e(Text, { style: styles.metaLabel }, 'Project: '), data.project_title),
      ),

      // Table header
      e(View, { style: styles.tableHeader },
        e(Text, { style: [styles.tableHeaderCell, styles.colNo] }, 'No'),
        e(Text, { style: [styles.tableHeaderCell, styles.colDesc] }, 'Description'),
        e(Text, { style: [styles.tableHeaderCell, styles.colQty] }, 'Quantity'),
        e(Text, { style: [styles.tableHeaderCell, styles.colPrice] }, 'Unit Price'),
        e(Text, { style: [styles.tableHeaderCell, styles.colTotal] }, 'Total'),
      ),

      // Rows
      ...data.items.map(TableRow),


   e(View, { style: styles.transportRow },
        e(Text, { style: styles.totalLabel }, 'Total of items'),
        e(Text, { style: styles.totalValue },  data.items.reduce((sum,item)=>{
          return sum + (item.unit_price * item.quantity)
        }, 0).toLocaleString()),
      ),
      // transporta
   e(View, { style: styles.transportRow },
        e(Text, { style: styles.totalLabel }, 'Transport & Installation'),
        e(Text, { style: styles.totalValue }, data.transport_installation.toLocaleString()),
      ),
      // Total
      e(View, { style: styles.totalRow },
        e(Text, { style: styles.totalLabel }, 'Total'),
        e(Text, { style: styles.totalValue },( parseFloat(data.total_amount + data.transport_installation)).toLocaleString('en-LK')),
      ),

      // Notes
      data.notes ? e(Text, { style: { marginTop: 10, fontSize: 8.5, color: '#555' } }, `Notes: ${data.notes}`) : null,

      // Footer
      e(View, { style: styles.thankYouBox },
        e(Text, { style: styles.thankYouText }, 'Thank you for considering our services.'),
        e(Text, { style: styles.thankYouBold }, `This quotation is valid until ${data.valid_until}`),
      ),
    )
  );

export default QuotationDoc;