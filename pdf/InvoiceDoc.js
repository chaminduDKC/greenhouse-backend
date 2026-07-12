// pdf/InvoiceDoc.js
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const GREEN = '#345526';
const BLUE = '#005C6F';
const MID_GREEN = '#537a41';
const LIGHT_GREEN = '#e8f5e2';
const RED = '#8a2f2f';
const AMBER = '#8a6d1f';

const styles = StyleSheet.create({
  page: { fontFamily: 'Helvetica', fontSize: 9, padding: '30 40', color: '#222' },

  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  companyName: { fontSize: 20, fontFamily: 'Helvetica-Bold', color: BLUE },
  companyMeta: { fontSize: 8, color: '#555', marginTop: 2 },

  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, marginTop: 6 },
  metaLabel: { fontFamily: 'Helvetica-Bold' },

  sectionTitle: {
    backgroundColor: GREEN,
    color: '#fff',
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    padding: '5 6',
    marginTop: 12,
    marginBottom: 4,
  },

  infoRow: { flexDirection: 'row', borderBottom: '0.5 solid #ccc' },
  infoRowAlt: { flexDirection: 'row', borderBottom: '0.5 solid #ccc', backgroundColor: '#f9f9f9' },
  infoLabel: { flex: 1, padding: '4 6', fontSize: 8.5, color: '#333' },
  infoValue: { width: 120, padding: '4 6', fontSize: 8.5, textAlign: 'right', fontFamily: 'Helvetica-Bold' },

  totalRow: { flexDirection: 'row', backgroundColor: GREEN, marginTop: 4 },
  totalLabel: { flex: 1, padding: '6 6', color: '#fff', fontFamily: 'Helvetica-Bold', fontSize: 10 },
  totalValue: { width: 120, padding: '6 6', color: '#fff', fontFamily: 'Helvetica-Bold', fontSize: 10, textAlign: 'right' },

  statusBadge: {
    marginTop: 6,
    alignSelf: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 3,
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#fff',
  },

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

const formatMoney = (value) => `Rs ${Number(value ?? 0).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const statusColor = (status) => {
  switch (status) {
    case 'paid':
      return GREEN;
    case 'overdue':
      return RED;
    case 'pending':
    default:
      return AMBER;
  }
};

/*
Expected props shape:
{
  company: {
    companyName: 'SOUTHERNGREENHOUSE',
    address: 'No 12, Main Street, Galle',
    phone: '077 123 4567 / 091 222 3333',
    email: 'info@southerngreenhouse.lk',
  },
  invoice: {
    client_name: 'Client',
    project_title: 'fds',
    amount_due: 12000,
    amount_paid: 0,
    amount_remaining: 12000,
    due_date: '2026-10-10',
    created_at: '2026-07-08 12:08:44',
    payment_status: 'pending',
    notes: '',
  }
}
*/

const InvoiceDoc = ({ company, invoice }) => {
  const amountDue = Number(invoice?.amount_due ?? 0);
  const amountPaid = Number(invoice?.amount_paid ?? 0);
  const amountRemaining = Number(invoice?.amount_remaining ?? (amountDue - amountPaid));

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
          e(Text, { style: { fontSize: 12, fontFamily: 'Helvetica-Bold', color: BLUE } }, 'INVOICE'),
          e(Text, { style: { fontSize: 8, color: '#555', marginTop: 4 } }, `Date: ${invoice?.created_at ?? ''}`),
          e(Text, { style: { fontSize: 8, color: '#555', marginTop: 2 } }, `Due: ${invoice?.due_date ?? ''}`),
          e(Text, {
            style: { ...styles.statusBadge, backgroundColor: statusColor(invoice?.payment_status) },
          }, (invoice?.payment_status ?? 'pending').toUpperCase()),
        ),
      ),

      // Client / project meta
      e(View, { style: styles.metaRow },
        e(Text, null, e(Text, { style: styles.metaLabel }, 'Client: '), invoice?.client_name ?? ''),
        e(Text, null, e(Text, { style: styles.metaLabel }, 'Project: '), invoice?.project_title ?? ''),
      ),

      // Amount summary
      e(Text, { style: styles.sectionTitle }, 'Amount Summary'),
      InfoRow('Amount due', formatMoney(amountDue), 0),
      InfoRow('Amount paid', formatMoney(amountPaid), 1),
      InfoRow('Amount remaining', formatMoney(amountRemaining), 2),

      // Total
      e(View, { style: styles.totalRow },
        e(Text, { style: styles.totalLabel }, 'Balance Due'),
        e(Text, { style: styles.totalValue }, formatMoney(amountRemaining)),
      ),

      // Notes
      invoice?.notes ? e(Text, { style: { marginTop: 10, fontSize: 8.5, color: '#555' } }, `Notes: ${invoice.notes}`) : "",

      // Signatures
      e(View, { style: styles.signatureRow },
        e(Text, { style: styles.signatureBox }, 'Client Signature'),
        e(Text, { style: styles.signatureBox }, 'Authorized Signature'),
      ),

      // Footer
      e(View, { style: styles.thankYouBox },
        e(Text, { style: styles.thankYouText }, 'Thank you for your business. Please settle the balance by the due date.'),
      ),
    )
  );
};

export default InvoiceDoc;