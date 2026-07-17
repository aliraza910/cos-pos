import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'
import { formatCurrency, formatDate } from './utils'

// ─── PDF Helpers ──────────────────────────────────────────────────────────────

export function createPDF(title: string): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const shopName = localStorage.getItem('shopName') || 'Gold Shop'
  const shopAddress = localStorage.getItem('shopAddress') || ''
  const shopPhone = localStorage.getItem('shopPhone') || ''

  // Header
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text(shopName, 105, 15, { align: 'center' })

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  if (shopAddress) doc.text(shopAddress, 105, 22, { align: 'center' })
  if (shopPhone) doc.text(`Phone: ${shopPhone}`, 105, 28, { align: 'center' })

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text(title, 105, 38, { align: 'center' })

  doc.setLineWidth(0.5)
  doc.line(10, 42, 200, 42)

  return doc
}

export function exportToPDF(
  title: string,
  headers: string[],
  rows: (string | number)[][],
  filename: string
) {
  const doc = createPDF(title)
  autoTable(doc, {
    head: [headers],
    body: rows.map(r => r.map(String)),
    startY: 45,
    styles: { fontSize: 9, cellPadding: 2 },
    headStyles: { fillColor: [180, 140, 50], textColor: 255 },
    alternateRowStyles: { fillColor: [250, 248, 240] },
  })
  doc.save(filename)
}

export function exportToExcel(
  title: string,
  headers: string[],
  rows: (string | number)[][],
  filename: string
) {
  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows])
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, title.slice(0, 31))
  XLSX.writeFile(wb, filename)
}

export function exportToCSV(
  headers: string[],
  rows: (string | number)[][],
  filename: string
) {
  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// ─── Sales Invoice ────────────────────────────────────────────────────────────
export function printSalesInvoice(sale: any) {
  const doc = createPDF('SALES INVOICE')
  let y = 48

  // Invoice meta
  doc.setFontSize(10)
  doc.text(`Invoice #: ${sale.invoiceNumber}`, 10, y)
  doc.text(`Date: ${formatDate(sale.date)}`, 140, y)
  y += 7
  if (sale.customer) {
    doc.text(`Customer: ${sale.customer.name}`, 10, y)
    if (sale.customer.phone) doc.text(`Phone: ${sale.customer.phone}`, 140, y)
    y += 7
  }

  // Items table
  autoTable(doc, {
    head: [['Item', 'Weight', 'Gold Rate', 'Making', 'Stone', 'Total']],
    body: (sale.items || []).map((item: any) => [
      item.jewelryItem?.sku || '-',
      formatCurrency(item.grossWeight),
      formatCurrency(item.goldRate),
      formatCurrency(item.makingCharges),
      formatCurrency(item.stoneCharges),
      formatCurrency(item.sellingPrice),
    ]),
    startY: y,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [180, 140, 50] },
  })

  const finalY = (doc as any).lastAutoTable.finalY + 5
  doc.text(`Sub Total:  ${formatCurrency(sale.grandTotal + sale.discount - sale.tax)}`, 130, finalY)
  doc.text(`Discount:   ${formatCurrency(sale.discount)}`, 130, finalY + 6)
  doc.text(`Tax:        ${formatCurrency(sale.tax)}`, 130, finalY + 12)
  doc.setFont('helvetica', 'bold')
  doc.text(`Grand Total: ${formatCurrency(sale.grandTotal)}`, 130, finalY + 18)
  doc.setFont('helvetica', 'normal')
  doc.text(`Paid:        ${formatCurrency(sale.paid)}`, 130, finalY + 24)
  doc.text(`Remaining:   ${formatCurrency(sale.remaining)}`, 130, finalY + 30)

  const footer = localStorage.getItem('invoiceFooter') || 'Thank you for your business!'
  doc.text(footer, 105, 285, { align: 'center' })

  doc.save(`invoice-${sale.invoiceNumber}.pdf`)
}

export function printGoldPurchaseReceipt(purchase: any) {
  const doc = createPDF('GOLD PURCHASE RECEIPT')
  let y = 48

  doc.setFontSize(10)
  doc.text(`Receipt #: ${purchase.receiptNumber}`, 10, y)
  doc.text(`Date: ${formatDate(purchase.date)}`, 140, y)
  y += 7
  const sellerName = purchase.customerId
    ? purchase.customer?.name
    : purchase.walkinName
  doc.text(`Seller: ${sellerName || '-'}`, 10, y)
  y += 10

  autoTable(doc, {
    head: [['Description', 'Value']],
    body: [
      ['Category', purchase.category?.name || '-'],
      ['Purity', purchase.purity?.name || '-'],
      ['Gross Weight', purchase.grossWeight + ' g'],
      ['Stone Weight', purchase.stoneWeight + ' g'],
      ['Net Weight', purchase.netWeight + ' g'],
      ['Gold Rate (per g)', formatCurrency(purchase.goldRate)],
      ['Deduction', purchase.deduction + '%'],
      ['Total Paid', formatCurrency(purchase.totalValue)],
      ['Payment Method', purchase.paymentMethod],
    ],
    startY: y,
    styles: { fontSize: 10 },
    headStyles: { fillColor: [180, 140, 50] },
  })

  doc.save(`gold-purchase-${purchase.receiptNumber}.pdf`)
}
