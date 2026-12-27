/**
 * Motor matemático de Execução Penal (Ano Comercial 360d / Mês 30d & Calendário Civil)
 */
export const PenalMathEngine = {
  parsePrazo(str) {
    if (!str || typeof str !== 'string') return 0;
    const clean = str.trim().toLowerCase().replace(/\s+/g, '');
    if (!clean) return 0;

    if (/^\d+$/.test(clean)) {
      return parseInt(clean, 10);
    }

    let anos = 0;
    let meses = 0;
    let dias = 0;

    const matchA = clean.match(/(\d+)a/);
    const matchM = clean.match(/(\d+)m/);
    const matchD = clean.match(/(\d+)d/);

    if (matchA) anos = parseInt(matchA[1], 10);
    if (matchM) meses = parseInt(matchM[1], 10);
    if (matchD) dias = parseInt(matchD[1], 10);

    return anos * 360 + meses * 30 + dias;
  },

  formatPrazo(totalDias) {
    const safe = Math.max(0, Math.floor(Number(totalDias) || 0));
    const anos = Math.floor(safe / 360);
    const restoAno = safe % 360;
    const meses = Math.floor(restoAno / 30);
    const dias = restoAno % 30;
    return `${anos}a${meses}m${dias}d`;
  },

  formatPrazoExtenso(input) {
    const totalDias = typeof input === 'string' ? this.parsePrazo(input) : Math.max(0, Math.floor(Number(input) || 0));
    if (totalDias === 0) return '0 dias';

    const anos = Math.floor(totalDias / 360);
    const restoAno = totalDias % 360;
    const meses = Math.floor(restoAno / 30);
    const dias = restoAno % 30;

    const partes = [];
    if (anos > 0) partes.push(`${anos} ${anos === 1 ? 'ano' : 'anos'}`);
    if (meses > 0) partes.push(`${meses} ${meses === 1 ? 'mês' : 'meses'}`);
    if (dias > 0) partes.push(`${dias} ${dias === 1 ? 'dia' : 'dias'}`);

    if (partes.length === 1) return partes[0];
    if (partes.length === 2) return `${partes[0]} e ${partes[1]}`;
    return `${partes[0]}, ${partes[1]} e ${partes[2]}`;
  },

  parseFactor(str) {
    if (!str || typeof str !== 'string') return NaN;
    const clean = str.trim().replace(',', '.');
    if (clean.includes('/')) {
      const parts = clean.split('/');
      if (parts.length === 2) {
        const n = parseFloat(parts[0]);
        const d = parseFloat(parts[1]);
        if (!isNaN(n) && !isNaN(d) && d > 0) return n / d;
      }
      return NaN;
    }
    return parseFloat(clean);
  },

  maskDateBR(val) {
    const digits = val.replace(/\D/g, '').slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  },

  parseDateBR(str) {
    if (!str || str.length !== 10) return null;
    const parts = str.split('/');
    if (parts.length !== 3) return null;
    const d = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const y = parseInt(parts[2], 10);
    if (isNaN(d) || isNaN(m) || isNaN(y)) return null;
    if (m < 1 || m > 12 || d < 1 || d > 31 || y < 1900 || y > 2200) return null;

    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
      return null;
    }
    return { year: y, month: m, day: d };
  },

  toISO(dateObj) {
    const y = String(dateObj.year).padStart(4, '0');
    const m = String(dateObj.month).padStart(2, '0');
    const d = String(dateObj.day).padStart(2, '0');
    return `${y}-${m}-${d}`;
  },

  fromISO(isoStr) {
    const parts = isoStr.split('-');
    if (parts.length !== 3) return '';
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  },

  formatDateObj(dt) {
    const d = String(dt.getDate()).padStart(2, '0');
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const y = String(dt.getFullYear()).padStart(4, '0');
    return `${d}/${m}/${y}`;
  },

  addPrazoToDate(startObj, totalDias, offsetDias = 0) {
    const anos = Math.floor(totalDias / 360);
    const restoAno = totalDias % 360;
    const meses = Math.floor(restoAno / 30);
    const dias = restoAno % 30;

    let targetYear = startObj.year + anos;
    let targetMonthZero = (startObj.month - 1) + meses;
    targetYear += Math.floor(targetMonthZero / 12);
    targetMonthZero = ((targetMonthZero % 12) + 12) % 12;

    const daysInTargetMonth = new Date(targetYear, targetMonthZero + 1, 0).getDate();
    let resultDate;

    if (startObj.day > daysInTargetMonth) {
      resultDate = new Date(targetYear, targetMonthZero + 1, 1);
    } else {
      resultDate = new Date(targetYear, targetMonthZero, startObj.day);
    }

    resultDate.setDate(resultDate.getDate() + dias + offsetDias);
    return this.formatDateObj(resultDate);
  },

  diffDatesCommercial(startObj, endObj) {
    const d1 = new Date(startObj.year, startObj.month - 1, startObj.day);
    const d2 = new Date(endObj.year, endObj.month - 1, endObj.day);
    if (d2 < d1) return null;

    let years = endObj.year - startObj.year;
    let months = endObj.month - startObj.month;
    let days = endObj.day - startObj.day;

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(endObj.year, endObj.month - 1, 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return years * 360 + months * 30 + days;
  }
};