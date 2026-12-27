import { initPenalCalculator } from '../components/penal-calculator.js';

/**
 * View isolada da Calculadora de Execução Penal (com ícones Lucide)
 */
export const CalculadoraView = {
    sidebarSubnavHtml: `
    <div>
      <div class="nav-group-label">Operações</div>
      <ul class="nav-list">
        <li><a href="#card-soma" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span><span class="nav-label">Soma</span></a></li>
        <li><a href="#card-subtracao" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus"><path d="M5 12h14"/></svg></span><span class="nav-label">Subtração</span></a></li>
        <li><a href="#card-multiplicacao" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span><span class="nav-label">Multiplicação</span></a></li>
        <li><a href="#card-divisao" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-divide"><circle cx="12" cy="6" r="1"/><line x1="5" x2="19" y1="12" y2="12"/><circle cx="12" cy="18" r="1"/></svg></span><span class="nav-label">Divisão</span></a></li>
        <li><a href="#card-fracao" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-percent"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg></span><span class="nav-label">Fração</span></a></li>
        <li><a href="#card-prazo-data" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-plus"><path d="M16 18h6"/><path d="M16 2v3"/><path d="M19 15v6"/><path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3"/><path d="M3 9h18"/><path d="M8 2v3"/></svg></span><span class="nav-label">Prazo + data</span></a></li>
        <li><a href="#card-diferenca-datas" class="nav-item anchor-link"><span class="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-range"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M17 14h-6"/><path d="M13 18H7"/><path d="M7 14h.01"/><path d="M17 18h.01"/></svg></span><span class="nav-label">Diferença de datas</span></a></li>
      </ul>
    </div>
  `,

    mount(container, { targetCardId } = {}) {
        container.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Calculadora de Execução Penal</h1>
        </div>
        <p class="page-subtitle">Cálculos de penas, frações, progressão de regime e datas.</p>

        <nav class="quick-jump-bar" aria-label="Atalhos das calculadoras">
          <a href="#card-soma" class="jump-pill">Soma</a>
          <a href="#card-subtracao" class="jump-pill">Subtração</a>
          <a href="#card-multiplicacao" class="jump-pill">Multiplicação</a>
          <a href="#card-divisao" class="jump-pill">Divisão</a>
          <a href="#card-fracao" class="jump-pill">Fração</a>
          <a href="#card-prazo-data" class="jump-pill">Prazo + data</a>
          <a href="#card-diferenca-datas" class="jump-pill">Diferença de datas</a>
        </nav>
      </div>

      <!-- BLOCO 1: OPERAÇÕES COM PRAZOS -->
      <section class="calc-section">
        <div class="section-header">
          <h2 class="section-title">Operações com prazos</h2>
          <p class="section-desc"></p>
        </div>

        <div class="cards-grid">
          <article id="card-soma" class="calc-card">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Soma</h3>
                  <p class="card-desc">Somar penas ou prazos.</p>
                </div>
              </div>
              <button type="button" id="clearSomaBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div id="somaInputs" class="inputs-stack"></div>
              <button type="button" id="addSomaBtn" class="btn-add-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                <span>Adicionar prazo</span>
              </button>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Resultado</span>
                <span id="resSoma" class="result-value">0a0m0d</span>
              </div>
              <button type="button" class="btn-copy" data-copy="resSoma">Copiar</button>
            </div>
          </article>

          <article id="card-subtracao" class="calc-card">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus"><path d="M5 12h14"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Subtração</h3>
                  <p class="card-desc">Do 1º prazo, subtrai os demais.</p>
                </div>
              </div>
              <button type="button" id="clearSubBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div id="subInputs" class="inputs-stack"></div>
              <button type="button" id="addSubBtn" class="btn-add-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                <span>Adicionar prazo</span>
              </button>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Resultado</span>
                <span id="resSub" class="result-value">0a0m0d</span>
                <span id="warnSub" class="result-warning">Subtrações excedem o 1º prazo (zerado).</span>
              </div>
              <button type="button" class="btn-copy" data-copy="resSub">Copiar</button>
            </div>
          </article>

          <article id="card-multiplicacao" class="calc-card">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Multiplicação</h3>
                  <p class="card-desc">Soma os prazos e multiplica pelo fator.</p>
                </div>
              </div>
              <button type="button" id="clearMultBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div id="multInputs" class="inputs-stack"></div>
              <button type="button" id="addMultBtn" class="btn-add-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                <span>Adicionar prazo</span>
              </button>
              <div class="summary-strip"><span>Soma dos prazos:</span><strong id="somaMult">0a0m0d</strong></div>
              <div>
                <label for="fatorMult" class="field-label">Multiplicar por</label>
                <input type="text" id="fatorMult" class="text-input" placeholder="ex.: 2 ou 1.5" inputmode="decimal" />
              </div>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Resultado</span>
                <span id="resMult" class="result-value">0a0m0d</span>
              </div>
              <button type="button" class="btn-copy" data-copy="resMult">Copiar</button>
            </div>
          </article>

          <article id="card-divisao" class="calc-card">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-divide"><circle cx="12" cy="6" r="1"/><line x1="5" x2="19" y1="12" y2="12"/><circle cx="12" cy="18" r="1"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Divisão</h3>
                  <p class="card-desc">Soma os prazos e divide pelo divisor.</p>
                </div>
              </div>
              <button type="button" id="clearDivBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div id="divInputs" class="inputs-stack"></div>
              <button type="button" id="addDivBtn" class="btn-add-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                <span>Adicionar prazo</span>
              </button>
              <div class="summary-strip"><span>Soma dos prazos:</span><strong id="somaDiv">0a0m0d</strong></div>
              <div>
                <label for="divisorInput" class="field-label">Dividir por</label>
                <input type="number" id="divisorInput" class="text-input" placeholder="ex.: 2, 3, 6" step="any" min="0.0001" />
              </div>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Resultado</span>
                <span id="resDiv" class="result-value">0a0m0d</span>
              </div>
              <button type="button" class="btn-copy" data-copy="resDiv">Copiar</button>
            </div>
          </article>

          <article id="card-fracao" class="calc-card card-span-full">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-percent"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Fração</h3>
                  <p class="card-desc">Aplica uma fração ou percentual.</p>
                </div>
              </div>
              <button type="button" id="clearFracBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div class="fraction-layout">
                <div style="display:flex; flex-direction:column; gap:14px;">
                  <div>
                    <label class="field-label">Prazos</label>
                    <div id="fracInputs" class="inputs-stack" style="margin-bottom:8px;"></div>
                    <button type="button" id="addFracBtn" class="btn-add-row">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                      <span>Adicionar prazo</span>
                    </button>
                  </div>
                  <div class="summary-strip"><span>Soma dos prazos:</span><strong id="somaFrac">0a0m0d</strong></div>
                  <div>
                    <label class="field-label">Fração</label>
                    <div class="fraction-manual-box">
                      <input type="number" id="fracNum" class="text-input" placeholder="Num." min="0" step="any" />
                      <span class="fraction-slash">/</span>
                      <input type="number" id="fracDen" class="text-input" placeholder="Den." min="0.0001" step="any" />
                    </div>
                  </div>
                </div>
                <div class="presets-groups">
                  <div>
                    <div class="preset-group-title">Frações</div>
                    <div id="fracPresetsGrid" class="chips-grid"></div>
                  </div>
                  <div>
                    <div class="preset-group-title">Percentuais</div>
                    <div id="percPresetsGrid" class="chips-grid"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Resultado da fração</span>
                <span id="resFrac" class="result-value">0a0m0d</span>
              </div>
              <button type="button" class="btn-copy" data-copy="resFrac">Copiar</button>
            </div>
          </article>
        </div>
      </section>

      <!-- BLOCO 2: OPERAÇÕES COM DATAS -->
      <section class="calc-section">
        <div class="section-header">
          <h2 class="section-title">Operações com datas</h2>
        </div>

        <div class="cards-grid">
          <article id="card-prazo-data" class="calc-card">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-plus"><path d="M16 18h6"/><path d="M16 2v3"/><path d="M19 15v6"/><path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3"/><path d="M3 9h18"/><path d="M8 2v3"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Soma de prazo à data</h3>
                  <p class="card-desc">Data inicial + prazos = data final.</p>
                </div>
              </div>
              <button type="button" id="clearPrazoDataBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div>
                <label for="dataInicialInput" class="field-label">Data inicial</label>
                <div class="date-field-wrap">
                  <input type="text" id="dataInicialInput" class="text-input" placeholder="dd/mm/aaaa" maxlength="10" inputmode="numeric" />
                  <input type="date" id="dataInicialNative" class="native-date-picker" aria-label="Selecionar data" />
                </div>
              </div>
              <div>
                <label class="field-label">Prazos</label>
                <div id="prazoDataInputs" class="inputs-stack" style="margin-bottom:8px;"></div>
                <button type="button" id="addPrazoDataBtn" class="btn-add-row">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                  <span>Adicionar prazo</span>
                </button>
              </div>
              <div class="summary-strip"><span>Soma dos prazos:</span><strong id="somaPrazoData">0a0m0d</strong></div>
              <div>
                <span class="field-label">Resultado</span>
                <div class="dual-date-results">
                  <div class="date-res-box"><span class="result-label">Data final (soma direta)</span><div id="resDataDireta" class="result-value">—</div></div>
                  <div class="date-res-box highlight"><span class="result-label">Contando o 1º dia (−1 dia)</span><div id="resDataPenal" class="result-value">—</div></div>
                </div>
              </div>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Término (cômputo penal)</span>
                <span id="resDataFooter" class="result-value" style="font-size:16px;">—</span>
              </div>
              <button type="button" id="copyPrazoDataBtn" class="btn-copy">Copiar</button>
            </div>
          </article>

          <article id="card-diferenca-datas" class="calc-card">
            <div class="card-head">
              <div class="card-title-group">
                <div class="symbol-box">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-range"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M17 14h-6"/><path d="M13 18H7"/><path d="M7 14h.01"/><path d="M17 18h.01"/></svg>
                </div>
                <div>
                  <h3 class="card-title">Soma de diferença de datas</h3>
                  <p class="card-desc">Tempo entre datas.</p>
                </div>
              </div>
              <button type="button" id="clearDifDatasBtn" class="btn-clear">Limpar</button>
            </div>
            <div class="card-body">
              <div class="periods-header">
                <span>Início</span><span>Fim</span><span>Período</span><span></span>
              </div>
              <div id="periodsContainer" class="inputs-stack"></div>
              <button type="button" id="addPeriodBtn" class="btn-add-row">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                <span>Adicionar período</span>
              </button>
            </div>
            <div class="card-footer">
              <div class="result-block">
                <span class="result-label">Prazo total</span>
                <span id="resDifDatasTotal" class="result-value">0a0m0d</span>
              </div>
              <button type="button" class="btn-copy" data-copy="resDifDatasTotal">Copiar</button>
            </div>
          </article>
        </div>
      </section>
    `;

        initPenalCalculator();

        if (targetCardId) {
            requestAnimationFrame(() => {
                const el = container.querySelector(`#${targetCardId}`);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }
    },

    unmount() { }
};