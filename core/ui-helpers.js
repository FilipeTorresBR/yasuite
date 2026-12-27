import { PenalMathEngine } from './penal-math.js';

/**
 * Funções auxiliares de UI (Toasts, Clipboard e Linhas Dinâmicas de Prazo)
 */
export const UIHelpers = {
  toastTimer: null,

  toast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  },

  copyText(text, label = 'Copiado!') {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      this.toast(label);
    } catch {
      this.toast('Erro ao copiar.');
    }
    document.body.removeChild(ta);
  },

  createPrazoRow({ symbol = null, removable = false, onInput, onRemove }) {
    const row = document.createElement('div');
    row.className = 'input-row';

    if (symbol) {
      const sym = document.createElement('span');
      sym.className = 'op-indicator';
      sym.style.display = 'inline-flex';
      sym.style.alignItems = 'center';
      sym.style.justifyContent = 'center';
      if (symbol === '+') {
        sym.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`;
      } else if (symbol === '−' || symbol === '-') {
        sym.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus"><path d="M5 12h14"/></svg>`;
      } else {
        sym.textContent = symbol;
      }
      row.appendChild(sym);
    }

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'text-input prazo-field';
    input.placeholder = 'ex.: 8a3m15d';
    input.addEventListener('input', onInput);
    row.appendChild(input);

    if (removable) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-remove-row';
      btn.title = 'Remover prazo';
      btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      btn.addEventListener('click', () => {
        row.remove();
        if (onRemove) onRemove();
      });
      row.appendChild(btn);
    }

    return row;
  },

  sumContainer(container) {
    let total = 0;
    container.querySelectorAll('.prazo-field').forEach(inp => {
      total += PenalMathEngine.parsePrazo(inp.value);
    });
    return total;
  }
};