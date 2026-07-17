import JsBarcode from 'jsbarcode'
import QRCode from 'qrcode'

export function generateBarcodeSVG(value: string): string {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  JsBarcode(svg, value, {
    format: 'CODE128',
    displayValue: true,
    fontSize: 12,
    height: 50,
    width: 2,
    margin: 5,
  })
  return new XMLSerializer().serializeToString(svg)
}

export async function generateQRDataURL(value: string): Promise<string> {
  return QRCode.toDataURL(value, {
    width: 150,
    margin: 2,
    color: { dark: '#000000', light: '#ffffff' },
  })
}

export function printBarcodeLabel(item: { sku: string; barcode: string; sellingPrice: number; category?: { name: string }; purity?: { name: string } }) {
  const win = window.open('', '_blank', 'width=400,height=300')
  if (!win) return

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  JsBarcode(svg, item.barcode, { format: 'CODE128', displayValue: true, fontSize: 10, height: 40, width: 1.5, margin: 3 })
  const svgStr = new XMLSerializer().serializeToString(svg)

  win.document.write(`
    <html><head><title>Label</title>
    <style>
      body { margin: 0; font-family: Arial, sans-serif; }
      .label { width: 58mm; padding: 4mm; border: 1px solid #ccc; }
      .shop-name { font-size: 10px; font-weight: bold; text-align: center; margin-bottom: 2px; }
      .item-name { font-size: 9px; text-align: center; color: #555; }
      .barcode { text-align: center; }
      .price { font-size: 12px; font-weight: bold; text-align: center; margin-top: 2px; }
      @media print { body { margin: 0; } }
    </style>
    </head><body>
    <div class="label">
      <div class="shop-name">${localStorage.getItem('shopName') || 'Gold Shop'}</div>
      <div class="item-name">${item.category?.name || ''} ${item.purity?.name || ''}</div>
      <div class="barcode">${svgStr}</div>
      <div class="price">PKR ${item.sellingPrice.toLocaleString()}</div>
      <div class="item-name">SKU: ${item.sku}</div>
    </div>
    <script>window.onload=()=>{ window.print(); window.close() }</script>
    </body></html>
  `)
  win.document.close()
}
