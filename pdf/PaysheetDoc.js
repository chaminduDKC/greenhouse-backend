// pdf/PaysheetDoc.js
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const GREEN = '#345526';
const BLUE = '#005C6F';
const MID_GREEN = '#537a41';
const LIGHT_GREEN = '#e8f5e2';
const RED = '#8a2f2f';

const styles = StyleSheet.create({
  page: { fontFamily: 'Helvetica', fontSize: 12, padding: '30 40', color: '#222' },

  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  companyName: { fontSize: 20, fontFamily: 'Helvetica-Bold', color: BLUE },
  companyMeta: { fontSize: 10, color: '#555', marginTop: 2 },

  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, marginTop: 6 },
  metaLabel: { fontFamily: 'Helvetica-Bold' },

  sectionTitle: {
    backgroundColor: GREEN,
    color: '#fff',
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    padding: '5 6',
    marginTop: 12,
    marginBottom: 4,
  },

  infoRow: { flexDirection: 'row', borderBottom: '0.5 solid #ccc' },
  infoRowAlt: { flexDirection: 'row', borderBottom: '0.5 solid #ccc', backgroundColor: '#f9f9f9' },
  infoLabel: { flex: 1, padding: '4 6', fontSize: 8.5, color: '#333' },
  infoValue: { width: 100, padding: '4 6', fontSize: 8.5, textAlign: 'right', fontFamily: 'Helvetica-Bold' },

  earningRow: { flexDirection: 'row', borderBottom: '0.5 solid #ccc' },
  earningRowAlt: { flexDirection: 'row', borderBottom: '0.5 solid #ccc', backgroundColor: '#f9f9f9' },
  earningLabel: { flex: 1, padding: '4 6', fontSize: 8.5, color: '#333' },
  earningValue: { width: 100, padding: '4 6', fontSize: 8.5, textAlign: 'right' },

  deductionLabel: { flex: 1, padding: '4 6', fontSize: 8.5, color: RED },
  deductionValue: { width: 100, padding: '4 6', fontSize: 8.5, textAlign: 'right', color: RED },

  totalRow: { flexDirection: 'row', backgroundColor: GREEN, marginTop: 4 },
  totalLabel: { flex: 1, padding: '6 6', color: '#fff', fontFamily: 'Helvetica-Bold', fontSize: 10 },
  totalValue: { width: 100, padding: '6 6', color: '#fff', fontFamily: 'Helvetica-Bold', fontSize: 10, textAlign: 'right' },

  thankYouBox: { marginTop: 20, backgroundColor: LIGHT_GREEN, border: '1 solid #a8d5a2', borderRadius: 3, padding: '10 14', alignItems: 'center' },
  thankYouText: { fontSize: 8.5, textAlign: 'center', color: '#2d4a2d', lineHeight: 1.6 },

  signatureRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 36 },
  signatureBox: { width: 180, borderTop: '0.5 solid #555', paddingTop: 4, fontSize: 8, textAlign: 'center', color: '#555' },
});

const e = React.createElement;

// Simple label/value row, alternating background
const InfoRow = (label, value, i) =>
  e(View, { key: label, style: i % 2 === 0 ? styles.infoRow : styles.infoRowAlt },
    e(Text, { style: styles.infoLabel }, label),
    e(Text, { style: styles.infoValue }, value),
  );

const EarningRow = (label, value, i) =>
  e(View, { key: label, style: i % 2 === 0 ? styles.earningRow : styles.earningRowAlt },
    e(Text, { style: styles.earningLabel }, label),
    e(Text, { style: styles.earningValue }, `Rs ${Number(value).toLocaleString()}`),
  );

const DeductionRow = (label, value, i) =>
  e(View, { key: label, style: i % 2 === 0 ? styles.earningRow : styles.earningRowAlt },
    e(Text, { style: styles.deductionLabel }, label),
    e(Text, { style: styles.deductionValue }, `- Rs ${Number(value).toLocaleString()}`),
  );

/*
Expected `data` shape:
{
  company: {
    name: 'SOUTHERNGREENHOUSE',
    address: 'No 12, Main Street, Galle',
    phone: '077 123 4567 / 091 222 3333',
    email: 'info@southerngreenhouse.lk',
  },
  employee_name: 'Kasun Perera',
  nic: '199512345678',
  period: 'June 2026',
  present_days: 26,
  half_days: 1,
  absent_days: 3,
  total_payable_days: 26.5,
  overtime_hours: 4,
  ot_rate: 250,        // per hour
  fixed_salary: 60000,
  overtime_pay: 1000,
  deductions: [
    { label: 'Salary Advance', amount: 3000 },
  ],
}
*/

const PaysheetDoc = ({ company, paysheet }) => {
  const totalDeductions = (paysheet.advance ?? 0);
  const totalPay = paysheet.total_amount - paysheet.salary_advance ?? 0;
  const totalOvertimePay = Number(paysheet.overtime_hours ?? 0) * Number(paysheet.overtime_rate ?? 0)

  return e(Document, null,
    e(Page, { size: 'A4', style: styles.page },

      // Header
      e(View, { style: styles.header },
        e(View, null,
          e(Text, { style: styles.companyName }, company?.companyName || ''),
          e(Text, { style: styles.companyMeta }, company?.address || ''),
          e(Text, { style: styles.companyMeta }, company?.phone || ''),
          e(Text, { style: styles.companyMeta }, company?.email || ''),
        ),
        e(View, { style: { textAlign: 'right' } },
          e(Text, { style: { fontSize: 12, fontFamily: 'Helvetica-Bold', color: BLUE } }, 'PAYSHEET'),
          e(Text, { style: { fontSize: 8, color: '#555', marginTop: 4 } }, `Period: ${paysheet.period_start} - ${paysheet.period_end}`),
        ),
      ),

      // Employee meta
      e(View, { style: styles.metaRow },
        e(Text, null, e(Text, { style: styles.metaLabel }, 'Employee: '), paysheet.worker_name ?? ""),
        e(Text, null, e(Text, { style: styles.metaLabel }, 'NIC: '), paysheet.nic ?? ""),
      ),

      // Attendance summary
      e(Text, { style: styles.sectionTitle }, 'Attendance Summary'),
      InfoRow('Present days', String(paysheet.present_days ?? 0), 0),
      InfoRow('Half days', String(paysheet.half_days ?? 0), 1),
      InfoRow('Absent days', String(paysheet.absent_days ?? 0), 2),
      InfoRow('Total payable days', String(paysheet.total_days ?? 0), 3),
      InfoRow('Overtime hours', `${paysheet.overtime_hours ?? 0}h`, 4),
      InfoRow('OT rate (per hour)', `Rs ${Number(paysheet.overtime_rate ?? 0).toLocaleString()}`, 5),

      // Earnings
      e(Text, { style: styles.sectionTitle }, 'Earnings'),
      EarningRow('Fixed salary', paysheet.fixed_salary ?? 0, 0),
      EarningRow('Overtime pay', totalOvertimePay ?? 0, 1),

      // Deductions
      e(Text, { style: styles.sectionTitle }, 'Deductions'),
       DeductionRow('Salary Advance', paysheet.salary_advance ?? 0),

      // Total
      e(View, { style: styles.totalRow },
        e(Text, { style: styles.totalLabel }, 'Total'),
        e(Text, { style: styles.totalValue }, `Rs ${totalPay.toLocaleString('en-LK', {minimumFractionDigits:2, maximumFractionDigits:2})}`),
      ),

      // Notes
      paysheet.notes ? e(Text, { style: { marginTop: 10, fontSize: 8.5, color: '#555' } }, `Notes: ${paysheet.notes ?? ""}`) : "",

      // Signatures
      e(View, { style: styles.signatureRow },
        e(Text, { style: styles.signatureBox }, 'Employee Signature'),
        e(Text, { style: styles.signatureBox }, 'Authorized Signature'),
      ),

      // Footer
      e(View, { style: styles.thankYouBox },
        e(Text, { style: styles.thankYouText }, 'This paysheet is generated for record-keeping purposes.'),
      ),
    )
  );
};

export default PaysheetDoc;