// PDF Receipt Generator
// Generates HTML for payment receipts and summaries with print/download options

import type { PaymentRecord, Worker, Pensioner } from "@/lib/db/schema"
import { numberToWords } from "./number-to-words"

interface ReceiptData {
  payment: PaymentRecord
  worker: Worker
  pensioner: Pensioner
}

export function generateReceiptHTML(data: ReceiptData): string {
  const { payment, worker, pensioner } = data
  const amountInWords = numberToWords(payment.importe_total)

  // Generate single receipt content
  const receiptContent = generateSingleReceipt(payment, worker, pensioner, amountInWords)

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Comprobante de Pago de Pensión - Folio ${payment.folio_number}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Arial', sans-serif; 
      font-size: 11px;
      background: white;
      padding: 20px;
    }
    
    @media print {
      body { padding: 0; }
      .page-break { page-break-after: always; }
    }
    
    .receipt-container {
      width: 210mm;
      margin: 0 auto;
      background: white;
    }
    .receipt-half {
      width: 100%;
      height: 148mm;
      padding: 10mm;
      position: relative;
    }
    .cut-line {
      width: 100%;
      border-top: 2px dashed #666;
      margin: 5mm 0;
      position: relative;
      text-align: center;
    }
    .cut-line:before {
      content: '✂ CORTAR AQUÍ ✂';
      background: white;
      padding: 0 10px;
      position: relative;
      top: -10px;
      font-size: 10px;
      color: #666;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #333;
    }
    .institution {
      flex: 1;
    }
    .institution-name {
      font-size: 13px;
      font-weight: bold;
      color: #333;
      margin-bottom: 3px;
    }
    .institution-subtitle {
      font-size: 10px;
      color: #666;
    }
    .folio-box {
      border: 2px solid #333;
      padding: 5px 10px;
      text-align: center;
    }
    .folio-label { font-size: 9px; font-weight: bold; }
    .folio-number { font-size: 16px; font-weight: bold; }
    
    .title {
      background: #8b7355;
      color: white;
      padding: 5px;
      text-align: center;
      font-weight: bold;
      font-size: 12px;
      margin-bottom: 10px;
    }
    .info-section {
      margin-bottom: 8px;
    }
    .info-row {
      display: flex;
      gap: 10px;
      margin-bottom: 5px;
    }
    .info-field {
      display: flex;
      align-items: center;
      flex: 1;
    }
    .info-label {
      font-weight: bold;
      margin-right: 5px;
      white-space: nowrap;
    }
    .info-value {
      border-bottom: 1px solid #333;
      flex: 1;
      padding: 2px 5px;
    }
    
    .perceptions-title {
      background: #d4c4b0;
      padding: 4px 8px;
      font-weight: bold;
      font-size: 11px;
      margin-bottom: 5px;
      text-align: center;
    }
    .perceptions-table {
      width: 100%;
      margin-bottom: 8px;
    }
    .perceptions-table td {
      padding: 3px 5px;
      border-bottom: 1px solid #ddd;
    }
    .amount {
      text-align: right;
      font-weight: bold;
    }
    .total-row {
      font-weight: bold;
      border-top: 2px solid #333;
      background: #f5f5f5;
    }
    
    .amount-words {
      font-size: 9px;
      margin: 8px 0;
      text-align: center;
      font-style: italic;
    }
    
    .signatures {
      display: flex;
      justify-content: space-around;
      margin-top: 20px;
      padding-top: 10px;
    }
    .signature-box {
      text-align: center;
      flex: 1;
    }
    .signature-line {
      border-top: 1px solid #333;
      margin-bottom: 3px;
      padding-top: 3px;
      font-size: 9px;
      font-weight: bold;
    }
    .signature-title {
      font-size: 8px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="receipt-container">
    ${receiptContent}
    <div class="cut-line"></div>
    ${receiptContent}
  </div>
</body>
</html>
  `
}

function generateSingleReceipt(
  payment: PaymentRecord,
  worker: Worker,
  pensioner: Pensioner,
  amountInWords: string,
): string {
  const perceptionsRows = payment.percepciones
    .map(
      (p) => `
    <tr>
      <td>${p.descripcion}</td>
      <td class="amount">$${p.importe.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
    </tr>
  `,
    )
    .join("")

  return `
    <div class="receipt-half">
      <div class="header">
        <div class="institution">
          <div class="institution-name">TECNOLÓGICO DE ESTUDIOS SUPERIORES DE JILOTEPEC</div>
          <div class="institution-subtitle">Jilotepec, edo. de Méx.</div>
        </div>
        <div class="folio-box">
          <div class="folio-label">FOLIO NO.</div>
          <div class="folio-number">${payment.folio_number}</div>
        </div>
      </div>

      <div class="title">COMPROBANTE DE PAGO DE PENSIÓN</div>

      <div class="info-section">
        <div class="info-row">
          <div class="info-field">
            <span class="info-label">Número:</span>
            <span class="info-value">${worker.numero}</span>
          </div>
          <div class="info-field">
            <span class="info-label">Nombre:</span>
            <span class="info-value">${worker.nombre}</span>
          </div>
          <div class="info-field">
            <span class="info-label">Fecha de pago:</span>
            <span class="info-value">${new Date(payment.fecha_pago).toLocaleDateString("es-MX")}</span>
          </div>
        </div>
        <div class="info-row">
          <div class="info-field">
            <span class="info-label">Nombre Pensionada:</span>
            <span class="info-value">${worker.nombre_pensionada || pensioner.nombre}</span>
          </div>
        </div>
        <div class="info-row">
          <div class="info-field">
            <span class="info-label">Cuenta Bancaria:</span>
            <span class="info-value">${worker.cuenta_pensionada || ""}</span>
          </div>
          <div class="info-field">
            <span class="info-label">Clabe:</span>
            <span class="info-value">${worker.clabe_pensionada || ""}</span>
          </div>
          <div class="info-field">
            <span class="info-label">Banco:</span>
            <span class="info-value">${worker.banco_pensionada || ""}</span>
          </div>
        </div>
      </div>

      <div class="perceptions-title">PERCEPCIONES</div>
      <table class="perceptions-table">
        ${perceptionsRows}
        <tr class="total-row">
          <td>IMPORTE TOTAL:</td>
          <td class="amount">$${payment.importe_total.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
      </table>

      <div class="amount-words">
        Recibí de TESJIL la cantidad de ${amountInWords}<br>
        por concepto de PENSIÓN ALIMENTICIA.
      </div>

      ${payment.observaciones ? `<div style="font-size: 9px; margin: 5px 0;"><strong>Observaciones:</strong> ${payment.observaciones}</div>` : ""}

      <div class="signatures">
        <div class="signature-box">
          <div class="signature-line">DEPARTAMENTO DE CONTABILIDAD</div>
          <div class="signature-title">AUTORIZO</div>
        </div>
        <div class="signature-box">
          <div class="signature-line">${(worker.nombre_pensionada || pensioner.nombre).toUpperCase()}</div>
          <div class="signature-title">RECIBIÓ</div>
        </div>
      </div>
    </div>
  `
}

export function generateSummaryHTML(data: ReceiptData): string {
  const { payment, worker, pensioner } = data
  const amountInWords = numberToWords(payment.importe_total)

  const perceptionsRows = payment.percepciones
    .map(
      (p, idx) => `
    <tr>
      <td style="text-align: center;">${idx + 1}</td>
      <td>${p.descripcion}</td>
      <td style="text-align: right;">$${p.importe.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
    </tr>
  `,
    )
    .join("")

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resumen de Pago de Pensión - Folio ${payment.folio_number}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Arial', sans-serif; 
      font-size: 12px;
      background: white;
      padding: 20px;
    }
    
    @media print {
      body { padding: 0; }
    }
    
    .document {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: white;
      padding: 20mm;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 3px solid #333;
    }
    .institution-name {
      font-size: 16px;
      font-weight: bold;
      color: #333;
    }
    .institution-subtitle {
      font-size: 11px;
      color: #666;
      margin-top: 3px;
    }
    .folio-box {
      border: 3px solid #333;
      padding: 8px 15px;
      text-align: center;
    }
    .folio-label { 
      font-size: 10px; 
      font-weight: bold;
      margin-bottom: 3px;
    }
    .folio-number { 
      font-size: 20px; 
      font-weight: bold; 
    }
    
    .title {
      background: #8b7355;
      color: white;
      padding: 10px;
      text-align: center;
      font-weight: bold;
      font-size: 16px;
      margin: 20px 0;
    }
    
    .section {
      margin: 20px 0;
    }
    .section-title {
      background: #d4c4b0;
      padding: 8px 10px;
      font-weight: bold;
      font-size: 13px;
      margin-bottom: 10px;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 15px;
    }
    .info-item {
      display: flex;
      padding: 5px 0;
    }
    .info-label {
      font-weight: bold;
      min-width: 140px;
    }
    .info-value {
      flex: 1;
      border-bottom: 1px solid #666;
      padding-left: 10px;
    }
    
    .table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
    }
    .table th {
      background: #8b7355;
      color: white;
      padding: 8px;
      text-align: left;
      font-weight: bold;
    }
    .table td {
      padding: 8px;
      border-bottom: 1px solid #ddd;
    }
    .table tr:hover {
      background: #f5f5f5;
    }
    .total-row {
      background: #f0f0f0;
      font-weight: bold;
      border-top: 2px solid #333;
    }
    
    .amount-words {
      background: #f9f9f9;
      border: 1px solid #ddd;
      padding: 15px;
      margin: 20px 0;
      text-align: center;
      font-style: italic;
    }
    
    .signatures {
      display: flex;
      justify-content: space-around;
      margin-top: 50px;
    }
    .signature-box {
      text-align: center;
      width: 200px;
    }
    .signature-line {
      border-top: 2px solid #333;
      margin-bottom: 5px;
      padding-top: 5px;
      font-weight: bold;
    }
    .signature-title {
      font-size: 10px;
      color: #666;
    }
    
    .footer {
      margin-top: 30px;
      padding-top: 15px;
      border-top: 1px solid #ddd;
      font-size: 10px;
      color: #666;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="document">
    <div class="header">
      <div>
        <div class="institution-name">TECNOLÓGICO DE ESTUDIOS SUPERIORES DE JILOTEPEC</div>
        <div class="institution-subtitle">Jilotepec, edo. de Méx.</div>
      </div>
      <div class="folio-box">
        <div class="folio-label">FOLIO NO.</div>
        <div class="folio-number">${payment.folio_number}</div>
      </div>
    </div>

    <div class="title">RESUMEN DE PAGO DE PENSIÓN</div>

    <div class="section">
      <div class="section-title">DATOS DEL TRABAJADOR</div>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Número:</span>
          <span class="info-value">${worker.numero}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Nombre:</span>
          <span class="info-value">${worker.nombre}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Cuenta Bancaria:</span>
          <span class="info-value">${worker.cuenta}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Banco:</span>
          <span class="info-value">${worker.banco}</span>
        </div>
        <div class="info-item">
          <span class="info-label">CLABE:</span>
          <span class="info-value">${worker.clabe}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Fecha de Pago:</span>
          <span class="info-value">${new Date(payment.fecha_pago).toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" })}</span>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">DATOS DE LA PENSIONADA</div>
      <div class="info-item">
        <span class="info-label">Nombre Completo:</span>
        <span class="info-value">${worker.nombre_pensionada || pensioner.nombre}</span>
      </div>
    </div>

    <div class="section">
      <div class="section-title">DETALLE DE PERCEPCIONES</div>
      <table class="table">
        <thead>
          <tr>
            <th style="width: 60px;">No.</th>
            <th>Descripción</th>
            <th style="width: 150px; text-align: right;">Importe</th>
          </tr>
        </thead>
        <tbody>
          ${perceptionsRows}
          <tr class="total-row">
            <td colspan="2" style="text-align: right; padding-right: 20px;">IMPORTE TOTAL:</td>
            <td style="text-align: right;">$${payment.importe_total.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="amount-words">
      <strong>Cantidad con letra:</strong><br>
      ${amountInWords}
    </div>

    ${
      payment.observaciones
        ? `
    <div class="section">
      <div class="section-title">OBSERVACIONES</div>
      <div style="padding: 10px; background: #f9f9f9; border: 1px solid #ddd;">
        ${payment.observaciones}
      </div>
    </div>
    `
        : ""
    }

    <div class="signatures">
      <div class="signature-box">
        <div class="signature-line">DEPARTAMENTO DE CONTABILIDAD</div>
        <div class="signature-title">AUTORIZO</div>
      </div>
      <div class="signature-box">
        <div class="signature-line">${(worker.nombre_pensionada || pensioner.nombre).toUpperCase()}</div>
        <div class="signature-title">RECIBIÓ</div>
      </div>
    </div>

    <div class="footer">
      Documento generado el ${new Date().toLocaleDateString("es-MX")} a las ${new Date().toLocaleTimeString("es-MX")}<br>
      Este documento es válido como comprobante de pago de pensión alimenticia.
    </div>
  </div>
</body>
</html>
  `
}
