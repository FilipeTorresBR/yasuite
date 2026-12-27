/**
 * Componente isolado de Calendário Mensal
 */
export class YasCalendar {
  constructor(container) {
    this.container = typeof container === 'string'
      ? document.querySelector(container)
      : container;

    const now = new Date();
    this.calYear = now.getFullYear();
    this.calMonth = now.getMonth();
  }

  mount() {
    if (!this.container) return;

    this.container.innerHTML = `
      <article class="widget-card" aria-label="Calendário">
        <div class="widget-header">
          <h2 id="calMonthYearLabel" class="widget-title">Calendário</h2>
          <div class="cal-nav-group">
            <button type="button" id="calPrevBtn" class="cal-nav-btn" title="Mês anterior" aria-label="Mês anterior" style="display:inline-flex; align-items:center; justify-content:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button type="button" id="calTodayBtn" class="cal-nav-btn" title="Voltar para hoje">Hoje</button>
            <button type="button" id="calNextBtn" class="cal-nav-btn" title="Próximo mês" aria-label="Próximo mês" style="display:inline-flex; align-items:center; justify-content:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div>
          <div class="cal-grid-weekdays">
            <div class="cal-weekday">Dom</div>
            <div class="cal-weekday">Seg</div>
            <div class="cal-weekday">Ter</div>
            <div class="cal-weekday">Qua</div>
            <div class="cal-weekday">Qui</div>
            <div class="cal-weekday">Sex</div>
            <div class="cal-weekday">Sáb</div>
          </div>
          <div id="calDaysGrid" class="cal-grid-days"></div>
        </div>
      </article>
    `;

    this.bindEvents();
    this.render();
  }

  bindEvents() {
    this.container.querySelector('#calPrevBtn').addEventListener('click', () => {
      this.calMonth -= 1;
      if (this.calMonth < 0) {
        this.calMonth = 11;
        this.calYear -= 1;
      }
      this.render();
    });

    this.container.querySelector('#calNextBtn').addEventListener('click', () => {
      this.calMonth += 1;
      if (this.calMonth > 11) {
        this.calMonth = 0;
        this.calYear += 1;
      }
      this.render();
    });

    this.container.querySelector('#calTodayBtn').addEventListener('click', () => {
      const now = new Date();
      this.calYear = now.getFullYear();
      this.calMonth = now.getMonth();
      this.render();
    });
  }

  render() {
    const grid = this.container.querySelector('#calDaysGrid');
    const label = this.container.querySelector('#calMonthYearLabel');
    grid.innerHTML = '';

    const monthDate = new Date(this.calYear, this.calMonth, 1);
    const monthName = monthDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    label.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    const firstWeekday = monthDate.getDay();
    const daysInMonth = new Date(this.calYear, this.calMonth + 1, 0).getDate();
    const prevMonthDays = new Date(this.calYear, this.calMonth, 0).getDate();

    const today = new Date();
    const isCurrentMonth = today.getFullYear() === this.calYear && today.getMonth() === this.calMonth;
    const todayDate = today.getDate();

    for (let i = firstWeekday - 1; i >= 0; i--) {
      const cell = document.createElement('div');
      cell.className = 'cal-day other-month';
      cell.textContent = prevMonthDays - i;
      grid.appendChild(cell);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day';
      if (isCurrentMonth && d === todayDate) {
        cell.classList.add('today');
      }
      cell.textContent = d;
      grid.appendChild(cell);
    }

    const totalCells = firstWeekday + daysInMonth;
    const trailing = (7 - (totalCells % 7)) % 7;
    for (let t = 1; t <= trailing; t++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day other-month';
      cell.textContent = t;
      grid.appendChild(cell);
    }
  }
}