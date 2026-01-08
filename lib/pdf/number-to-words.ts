// Number to words converter for Spanish
// Converts numeric amounts to written words for receipts

export function numberToWords(amount: number): string {
  const units = ["", "UN", "DOS", "TRES", "CUATRO", "CINCO", "SEIS", "SIETE", "OCHO", "NUEVE"]
  const teens = [
    "DIEZ",
    "ONCE",
    "DOCE",
    "TRECE",
    "CATORCE",
    "QUINCE",
    "DIECISÉIS",
    "DIECISIETE",
    "DIECIOCHO",
    "DIECINUEVE",
  ]
  const tens = ["", "", "VEINTE", "TREINTA", "CUARENTA", "CINCUENTA", "SESENTA", "SETENTA", "OCHENTA", "NOVENTA"]
  const hundreds = [
    "",
    "CIENTO",
    "DOSCIENTOS",
    "TRESCIENTOS",
    "CUATROCIENTOS",
    "QUINIENTOS",
    "SEISCIENTOS",
    "SETECIENTOS",
    "OCHOCIENTOS",
    "NOVECIENTOS",
  ]

  const integer = Math.floor(amount)
  const cents = Math.round((amount - integer) * 100)

  if (integer === 0) {
    return `CERO PESOS ${cents.toString().padStart(2, "0")}/100 M.N.`
  }

  function convertLessThanThousand(n: number): string {
    if (n === 0) return ""

    const h = Math.floor(n / 100)
    const t = Math.floor((n % 100) / 10)
    const u = n % 10

    let result = ""

    // Hundreds
    if (h > 0) {
      result += n === 100 ? "CIEN" : hundreds[h]
    }

    // Tens and units
    if (t === 0) {
      if (u > 0) result += (result ? " " : "") + units[u]
    } else if (t === 1) {
      result += (result ? " " : "") + teens[u]
    } else {
      result += (result ? " " : "") + tens[t]
      if (u > 0) {
        result += (t === 2 ? "" : " Y ") + units[u]
      }
    }

    return result
  }

  function convertNumber(n: number): string {
    if (n === 0) return "CERO"

    const millions = Math.floor(n / 1000000)
    const thousands = Math.floor((n % 1000000) / 1000)
    const remainder = n % 1000

    let words = ""

    if (millions > 0) {
      if (millions === 1) {
        words += "UN MILLÓN"
      } else {
        words += convertLessThanThousand(millions) + " MILLONES"
      }
    }

    if (thousands > 0) {
      if (words) words += " "
      if (thousands === 1) {
        words += "MIL"
      } else {
        words += convertLessThanThousand(thousands) + " MIL"
      }
    }

    if (remainder > 0) {
      if (words) words += " "
      words += convertLessThanThousand(remainder)
    }

    return words
  }

  const integerWords = convertNumber(integer)
  return `(${integerWords} PESOS ${cents.toString().padStart(2, "0")}/100 M.N.)`
}
