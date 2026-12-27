import { PenalMathEngine } from '../core/penal-math.js';
import { UIHelpers } from '../core/ui-helpers.js';

/**
 * Inicialização e gerenciamento de eventos das 7 Calculadoras Penais
 */
export function initPenalCalculator() {
  // --- 1. SOMA (+) ---
  const somaBox = document.getElementById('somaInputs');
  const resSoma = document.getElementById('resSoma');
  const calcSoma = () => {
    resSoma.textContent = PenalMathEngine.formatPrazo(UIHelpers.sumContainer(somaBox));
  };
  const addSomaRow = () => {
    const idx = somaBox.children.length;
    somaBox.appendChild(UIHelpers.createPrazoRow({
      symbol: idx === 0 ? null : '+',
      removable: idx >= 2,
      onInput: calcSoma,
      onRemove: calcSoma
    }));
  };
  const resetSoma = () => {
    somaBox.innerHTML = '';
    addSomaRow();
    addSomaRow();
    calcSoma();
  };
  document.getElementById('addSomaBtn').addEventListener('click', addSomaRow);
  document.getElementById('clearSomaBtn').addEventListener('click', resetSoma);
  resetSoma();

  // --- 2. SUBTRAÇÃO (−) ---
  const subBox = document.getElementById('subInputs');
  const resSub = document.getElementById('resSub');
  const warnSub = document.getElementById('warnSub');
  const calcSub = () => {
    const fields = Array.from(subBox.querySelectorAll('.prazo-field'));
    const base = fields.length ? PenalMathEngine.parsePrazo(fields[0].value) : 0;
    let descontos = 0;
    for (let i = 1; i < fields.length; i++) {
      descontos += PenalMathEngine.parsePrazo(fields[i].value);
    }
    const diff = base - descontos;
    if (diff < 0) {
      resSub.textContent = '0a0m0d';
      warnSub.classList.add('visible');
    } else {
      resSub.textContent = PenalMathEngine.formatPrazo(diff);
      warnSub.classList.remove('visible');
    }
  };
  const addSubRow = () => {
    const idx = subBox.children.length;
    subBox.appendChild(UIHelpers.createPrazoRow({
      symbol: idx === 0 ? null : '−',
      removable: idx >= 2,
      onInput: calcSub,
      onRemove: calcSub
    }));
  };
  const resetSub = () => {
    subBox.innerHTML = '';
    addSubRow();
    addSubRow();
    calcSub();
  };
  document.getElementById('addSubBtn').addEventListener('click', addSubRow);
  document.getElementById('clearSubBtn').addEventListener('click', resetSub);
  resetSub();

  // --- 3. MULTIPLICAÇÃO (×) ---
  const multBox = document.getElementById('multInputs');
  const somaMultEl = document.getElementById('somaMult');
  const fatorMult = document.getElementById('fatorMult');
  const resMult = document.getElementById('resMult');
  const calcMult = () => {
    const soma = UIHelpers.sumContainer(multBox);
    somaMultEl.textContent = PenalMathEngine.formatPrazo(soma);
    const factor = PenalMathEngine.parseFactor(fatorMult.value);
    if (isNaN(factor) || factor < 0 || soma <= 0) {
      resMult.textContent = '0a0m0d';
      return;
    }
    resMult.textContent = PenalMathEngine.formatPrazo(Math.floor(soma * factor));
  };
  const addMultRow = () => {
    const idx = multBox.children.length;
    multBox.appendChild(UIHelpers.createPrazoRow({
      symbol: idx === 0 ? null : '+',
      removable: idx >= 1,
      onInput: calcMult,
      onRemove: calcMult
    }));
  };
  const resetMult = () => {
    multBox.innerHTML = '';
    addMultRow();
    fatorMult.value = '';
    calcMult();
  };
  document.getElementById('addMultBtn').addEventListener('click', addMultRow);
  fatorMult.addEventListener('input', calcMult);
  document.getElementById('clearMultBtn').addEventListener('click', resetMult);
  resetMult();

  // --- 4. DIVISÃO (÷) ---
  const divBox = document.getElementById('divInputs');
  const somaDivEl = document.getElementById('somaDiv');
  const divisorInp = document.getElementById('divisorInput');
  const resDiv = document.getElementById('resDiv');
  const calcDiv = () => {
    const soma = UIHelpers.sumContainer(divBox);
    somaDivEl.textContent = PenalMathEngine.formatPrazo(soma);
    const divisor = parseFloat(divisorInp.value);
    if (isNaN(divisor) || divisor <= 0 || soma <= 0) {
      resDiv.textContent = '0a0m0d';
      return;
    }
    resDiv.textContent = PenalMathEngine.formatPrazo(Math.floor(soma / divisor));
  };
  const addDivRow = () => {
    const idx = divBox.children.length;
    divBox.appendChild(UIHelpers.createPrazoRow({
      symbol: idx === 0 ? null : '+',
      removable: idx >= 2,
      onInput: calcDiv,
      onRemove: calcDiv
    }));
  };
  const resetDiv = () => {
    divBox.innerHTML = '';
    addDivRow();
    divisorInp.value = '';
    calcDiv();
  };
  document.getElementById('addDivBtn').addEventListener('click', addDivRow);
  divisorInp.addEventListener('input', calcDiv);
  document.getElementById('clearDivBtn').addEventListener('click', resetDiv);
  resetDiv();

  // --- 5. FRAÇÃO (⅔) ---
  const fracBox = document.getElementById('fracInputs');
  const somaFracEl = document.getElementById('somaFrac');
  const fracNum = document.getElementById('fracNum');
  const fracDen = document.getElementById('fracDen');
  const resFrac = document.getElementById('resFrac');

  const FRACOES = [
    { label: '1/6', n: 1, d: 6 },
    { label: '1/5', n: 1, d: 5 },
    { label: '1/4', n: 1, d: 4 },
    { label: '1/3', n: 1, d: 3 },
    { label: '2/5', n: 2, d: 5 },
    { label: '1/2', n: 1, d: 2 },
    { label: '3/5', n: 3, d: 5 },
    { label: '2/3', n: 2, d: 3 }
  ];
  const PERCENTUAIS = [16, 20, 25, 30, 40, 50, 55, 60, 70, 75, 80, 85];

  const clearFracChips = () => {
    document.querySelectorAll('#card-fracao .chip-btn').forEach(b => b.classList.remove('active'));
  };

  const calcFrac = () => {
    const soma = UIHelpers.sumContainer(fracBox);
    somaFracEl.textContent = PenalMathEngine.formatPrazo(soma);
    const n = parseFloat(fracNum.value);
    const d = parseFloat(fracDen.value);
    if (isNaN(n) || isNaN(d) || d <= 0 || n < 0 || soma <= 0) {
      resFrac.textContent = '0a0m0d';
      return;
    }
    resFrac.textContent = PenalMathEngine.formatPrazo(Math.floor((soma * n) / d));
  };

  const fracPresetsGrid = document.getElementById('fracPresetsGrid');
  FRACOES.forEach(f => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = f.label;
    btn.addEventListener('click', () => {
      clearFracChips();
      btn.classList.add('active');
      fracNum.value = f.n;
      fracDen.value = f.d;
      calcFrac();
    });
    fracPresetsGrid.appendChild(btn);
  });

  const percPresetsGrid = document.getElementById('percPresetsGrid');
  PERCENTUAIS.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = `${p}%`;
    btn.addEventListener('click', () => {
      clearFracChips();
      btn.classList.add('active');
      fracNum.value = p;
      fracDen.value = 100;
      calcFrac();
    });
    percPresetsGrid.appendChild(btn);
  });

  [fracNum, fracDen].forEach(inp => {
    inp.addEventListener('input', () => {
      clearFracChips();
      calcFrac();
    });
  });

  const addFracRow = () => {
    const idx = fracBox.children.length;
    fracBox.appendChild(UIHelpers.createPrazoRow({
      symbol: idx === 0 ? null : '+',
      removable: idx >= 1,
      onInput: calcFrac,
      onRemove: calcFrac
    }));
  };
  const resetFrac = () => {
    fracBox.innerHTML = '';
    addFracRow();
    fracNum.value = '';
    fracDen.value = '';
    clearFracChips();
    calcFrac();
  };
  document.getElementById('addFracBtn').addEventListener('click', addFracRow);
  document.getElementById('clearFracBtn').addEventListener('click', resetFrac);
  resetFrac();

  // --- 6. SOMA DE PRAZO À DATA (→) ---
  const dataIniTxt = document.getElementById('dataInicialInput');
  const dataIniNat = document.getElementById('dataInicialNative');
  const prazoDataBox = document.getElementById('prazoDataInputs');
  const somaPrazoDataEl = document.getElementById('somaPrazoData');
  const resDataDireta = document.getElementById('resDataDireta');
  const resDataPenal = document.getElementById('resDataPenal');
  const resDataFooter = document.getElementById('resDataFooter');

  const calcPrazoData = () => {
    const soma = UIHelpers.sumContainer(prazoDataBox);
    somaPrazoDataEl.textContent = PenalMathEngine.formatPrazo(soma);

    const startObj = PenalMathEngine.parseDateBR(dataIniTxt.value);
    if (!startObj) {
      resDataDireta.textContent = '—';
      resDataPenal.textContent = '—';
      resDataFooter.textContent = '—';
      return;
    }

    const direta = PenalMathEngine.addPrazoToDate(startObj, soma, 0);
    const penal = PenalMathEngine.addPrazoToDate(startObj, soma, -1);
    resDataDireta.textContent = direta;
    resDataPenal.textContent = penal;
    resDataFooter.textContent = penal;
  };

  dataIniTxt.addEventListener('input', (e) => {
    e.target.value = PenalMathEngine.maskDateBR(e.target.value);
    const parsed = PenalMathEngine.parseDateBR(e.target.value);
    if (parsed) dataIniNat.value = PenalMathEngine.toISO(parsed);
    calcPrazoData();
  });

  dataIniNat.addEventListener('change', (e) => {
    if (e.target.value) {
      dataIniTxt.value = PenalMathEngine.fromISO(e.target.value);
      calcPrazoData();
    }
  });

  const addPrazoDataRow = () => {
    const idx = prazoDataBox.children.length;
    prazoDataBox.appendChild(UIHelpers.createPrazoRow({
      symbol: idx === 0 ? null : '+',
      removable: idx >= 1,
      onInput: calcPrazoData,
      onRemove: calcPrazoData
    }));
  };

  const resetPrazoData = () => {
    dataIniTxt.value = '';
    dataIniNat.value = '';
    prazoDataBox.innerHTML = '';
    addPrazoDataRow();
    calcPrazoData();
  };

  document.getElementById('addPrazoDataBtn').addEventListener('click', addPrazoDataRow);
  document.getElementById('clearPrazoDataBtn').addEventListener('click', resetPrazoData);
  document.getElementById('copyPrazoDataBtn').addEventListener('click', () => {
    const prazoExtenso = PenalMathEngine.formatPrazoExtenso(somaPrazoDataEl.textContent);
    const summary = `Data inicial: ${dataIniTxt.value || '—'} | Prazo: ${prazoExtenso} | Data final (direta): ${resDataDireta.textContent} | Contando o 1º dia (−1 dia): ${resDataPenal.textContent}`;
    UIHelpers.copyText(summary, 'Datas copiadas!');
  });
  resetPrazoData();

  // --- 7. SOMA DE DIFERENÇA DE DATAS (↔) ---
  const periodsContainer = document.getElementById('periodsContainer');
  const resDifTotal = document.getElementById('resDifDatasTotal');

  const calcDifDatas = () => {
    let totalDias = 0;
    periodsContainer.querySelectorAll('.period-row').forEach(row => {
      const iniVal = row.querySelector('.dt-ini').value;
      const fimVal = row.querySelector('.dt-fim').value;
      const badge = row.querySelector('.period-badge');

      const dIni = PenalMathEngine.parseDateBR(iniVal);
      const dFim = PenalMathEngine.parseDateBR(fimVal);

      if (dIni && dFim) {
        const diff = PenalMathEngine.diffDatesCommercial(dIni, dFim);
        if (diff === null) {
          badge.textContent = 'Inválido';
          badge.classList.add('invalid');
        } else {
          badge.classList.remove('invalid');
          badge.textContent = PenalMathEngine.formatPrazo(diff);
          totalDias += diff;
        }
      } else {
        badge.classList.remove('invalid');
        badge.textContent = '0a0m0d';
      }
    });
    resDifTotal.textContent = PenalMathEngine.formatPrazo(totalDias);
  };

  const addPeriodRow = () => {
    const idx = periodsContainer.children.length;
    const row = document.createElement('div');
    row.className = 'period-row';

    row.innerHTML = `
      <div class="date-field-wrap">
        <input type="text" class="text-input dt-ini" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric" />
        <input type="date" class="native-date-picker pk-ini" aria-label="Início" />
      </div>
      <div class="date-field-wrap">
        <input type="text" class="text-input dt-fim" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric" />
        <input type="date" class="native-date-picker pk-fim" aria-label="Fim" />
      </div>
      <div class="period-badge">0a0m0d</div>
      <div style="display:flex; justify-content:center;">
        ${idx >= 2 ? '<button type="button" class="btn-remove-row" title="Remover período"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>' : ''}
      </div>
    `;

    const txtIni = row.querySelector('.dt-ini');
    const pkIni = row.querySelector('.pk-ini');
    const txtFim = row.querySelector('.dt-fim');
    const pkFim = row.querySelector('.pk-fim');

    txtIni.addEventListener('input', (e) => {
      e.target.value = PenalMathEngine.maskDateBR(e.target.value);
      const p = PenalMathEngine.parseDateBR(e.target.value);
      if (p) pkIni.value = PenalMathEngine.toISO(p);
      calcDifDatas();
    });
    pkIni.addEventListener('change', (e) => {
      if (e.target.value) {
        txtIni.value = PenalMathEngine.fromISO(e.target.value);
        calcDifDatas();
      }
    });

    txtFim.addEventListener('input', (e) => {
      e.target.value = PenalMathEngine.maskDateBR(e.target.value);
      const p = PenalMathEngine.parseDateBR(e.target.value);
      if (p) pkFim.value = PenalMathEngine.toISO(p);
      calcDifDatas();
    });
    pkFim.addEventListener('change', (e) => {
      if (e.target.value) {
        txtFim.value = PenalMathEngine.fromISO(e.target.value);
        calcDifDatas();
      }
    });

    const delBtn = row.querySelector('.btn-remove-row');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        row.remove();
        calcDifDatas();
      });
    }

    periodsContainer.appendChild(row);
  };

  const resetDifDatas = () => {
    periodsContainer.innerHTML = '';
    addPeriodRow();
    addPeriodRow();
    calcDifDatas();
  };

  document.getElementById('addPeriodBtn').addEventListener('click', addPeriodRow);
  document.getElementById('clearDifDatasBtn').addEventListener('click', resetDifDatas);
  resetDifDatas();

  // Botões Copiar genéricos (copia o prazo por extenso)
  document.querySelectorAll('.btn-copy[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-copy'));
      if (target) {
        const rawText = target.textContent.trim();
        const extenso = PenalMathEngine.formatPrazoExtenso(rawText);
        UIHelpers.copyText(extenso, `Copiado: ${extenso}`);
      }
    });
  });
}