import { YasCalendar } from '../components/calendar.js';
import { YasWeather } from '../components/weather.js';

/**
 * View isolada da Tela Inicial (Saudação, Relógio, Calendário, Clima e Atalhos)
 */
export const HomeView = {
  clockInterval: null,

  mount(container, { navigate }) {
    container.innerHTML = `
      <section class="home-dashboard" aria-label="Tela inicial">
        <div class="home-hero-card">
          <div>
            <div id="homeFullDate" class="greeting-eyebrow">Carregando data...</div>
            <h1 id="homeGreetingTitle" class="greeting-title">Boa tarde, Yas</h1>
            <p class="greeting-sub">Bem-vinda ao seu espaço de trabalho.</p>
          </div>

          <div class="clock-widget" aria-label="Relógio atual">
            <div class="clock-time">
              <span id="homeClockHM">--:--</span><span id="homeClockSec" class="clock-seconds">:--</span>
            </div>
            <div id="homeClockDayShort" class="clock-date-short">--/--/----</div>
          </div>
        </div>

        <div class="home-widgets-grid">
          <div id="calendarWidgetSlot"></div>
          <div id="weatherWidgetSlot"></div>
        </div>

        <article class="home-shortcuts-card" aria-label="Acesso rápido">
          <div class="widget-header">
            <h2 class="widget-title">Acesso Rápido — Calculadora Penal</h2>
            <button type="button" id="openFullCalcBtn" class="cal-nav-btn">Abrir todas</button>
          </div>

          <div class="shortcuts-grid">
            <button type="button" class="shortcut-tile" data-jump-card="card-soma">
              <span class="shortcut-sym">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              </span>
              <div>
                <div class="shortcut-info-title">Soma de Prazos</div>
                <div class="shortcut-info-sub">Unificar condenações</div>
              </div>
            </button>
            <button type="button" class="shortcut-tile" data-jump-card="card-subtracao">
              <span class="shortcut-sym">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus"><path d="M5 12h14"/></svg>
              </span>
              <div>
                <div class="shortcut-info-title">Subtração</div>
                <div class="shortcut-info-sub">Detração e comutação</div>
              </div>
            </button>
            <button type="button" class="shortcut-tile" data-jump-card="card-fracao">
              <span class="shortcut-sym">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-percent"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
              </span>
              <div>
                <div class="shortcut-info-title">Fração / LEP</div>
                <div class="shortcut-info-sub">Progressão e livramento</div>
              </div>
            </button>
            <button type="button" class="shortcut-tile" data-jump-card="card-prazo-data">
              <span class="shortcut-sym">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-plus"><path d="M16 18h6"/><path d="M16 2v3"/><path d="M19 15v6"/><path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3"/><path d="M3 9h18"/><path d="M8 2v3"/></svg>
              </span>
              <div>
                <div class="shortcut-info-title">Prazo + Data</div>
                <div class="shortcut-info-sub">Término e datas-base</div>
              </div>
            </button>
            <button type="button" class="shortcut-tile" data-jump-card="card-diferenca-datas">
              <span class="shortcut-sym">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-range"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M17 14h-6"/><path d="M13 18H7"/><path d="M7 14h.01"/><path d="M17 18h.01"/></svg>
              </span>
              <div>
                <div class="shortcut-info-title">Diferença de Datas</div>
                <div class="shortcut-info-sub">Períodos de prisão</div>
              </div>
            </button>
          </div>
        </article>
      </section>
    `;

    // Monta os subcomponentes
    new YasCalendar(container.querySelector('#calendarWidgetSlot')).mount();
    new YasWeather(container.querySelector('#weatherWidgetSlot')).mount();

    // Inicia relógio
    this.updateClock(container);
    this.clockInterval = setInterval(() => this.updateClock(container), 1000);

    // Eventos de navegação para a calculadora
    container.querySelector('#openFullCalcBtn').addEventListener('click', () => {
      navigate('calculadora');
    });

    container.querySelectorAll('[data-jump-card]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigate('calculadora', { targetCardId: btn.getAttribute('data-jump-card') });
      });
    });
  },

  unmount() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }
  },

  updateClock(container) {
    const now = new Date();
    const hour = now.getHours();
    let saudacao = 'Boa noite';
    if (hour >= 5 && hour < 12) saudacao = 'Bom dia';
    else if (hour >= 12 && hour < 18) saudacao = 'Boa tarde';

    const titleEl = container.querySelector('#homeGreetingTitle');
    if (titleEl) titleEl.textContent = `${saudacao}, Yas`;

    const hh = String(hour).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    container.querySelector('#homeClockHM').textContent = `${hh}:${mm}`;
    container.querySelector('#homeClockSec').textContent = `:${ss}`;

    const dd = String(now.getDate()).padStart(2, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    container.querySelector('#homeClockDayShort').textContent = `${dd}/${mo}/${now.getFullYear()}`;

    container.querySelector('#homeFullDate').textContent = now.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
};