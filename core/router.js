import { HomeView } from '../views/home-view.js';
import { CalculadoraView } from '../views/calculadora-view.js';

export const SidebarController = {
  COLLAPSE_KEY: 'exec_penal_sidebar_collapsed',

  init() {
    const isCollapsed = localStorage.getItem(this.COLLAPSE_KEY) === '1';
    if (isCollapsed) {
      document.body.classList.add('sidebar-collapsed');
    }

    const backdrop = document.getElementById('globalBackdrop');

    document.getElementById('desktopSidebarToggle').addEventListener('click', () => {
      if (window.innerWidth <= 860) {
        document.body.classList.remove('mobile-menu-open');
        backdrop.classList.remove('visible');
      } else {
        const collapsed = document.body.classList.toggle('sidebar-collapsed');
        localStorage.setItem(this.COLLAPSE_KEY, collapsed ? '1' : '0');
      }
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.body.classList.add('mobile-menu-open');
      backdrop.classList.add('visible');
    });
  }
};

export const ToolRouter = {
  // Registro central de todas as telas (Views) do sistema
  routes: {
    inicio: {
      view: HomeView
    },
    calculadora: {
      view: CalculadoraView
    },
    remicao: {
      title: 'Remição de Pena (LEP, art. 126)',
      desc: 'Módulo preparado para calcular 1 dia de pena a cada 3 dias trabalhados ou 12 horas de estudo.'
    }
  },

  activeView: null,

  init() {
    document.querySelectorAll('.nav-item[data-route]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.navigate(btn.getAttribute('data-route'));
        if (window.innerWidth <= 860) {
          document.body.classList.remove('mobile-menu-open');
          document.getElementById('globalBackdrop').classList.remove('visible');
        }
      });
    });

    // Inicia na tela Home
    this.navigate('inicio');
  },

  navigate(routeKey, params = {}) {
    const route = this.routes[routeKey];
    if (!route) return;

    // Atualiza estado ativo no menu
    document.querySelectorAll('.nav-item[data-route]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-route') === routeKey);
    });

    // Desmonta a view anterior (ex.: limpa o setInterval do relógio da Home)
    if (this.activeView && typeof this.activeView.unmount === 'function') {
      this.activeView.unmount();
    }

    const viewSlot = document.getElementById('appViewSlot');
    const subnavSlot = document.getElementById('sidebarSubnavSlot');
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (route.view) {
      this.activeView = route.view;
      subnavSlot.innerHTML = route.view.sidebarSubnavHtml || '';
      route.view.mount(viewSlot, {
        ...params,
        navigate: (nextRoute, nextParams) => this.navigate(nextRoute, nextParams)
      });

      // Fecha drawer mobile ao clicar nas âncoras do submenu
      subnavSlot.querySelectorAll('.anchor-link').forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth <= 860) {
            document.body.classList.remove('mobile-menu-open');
            document.getElementById('globalBackdrop').classList.remove('visible');
          }
        });
      });
    } else {
      // Renderiza tela padrão de "Em breve"
      this.activeView = null;
      subnavSlot.innerHTML = '';
      viewSlot.innerHTML = `
        <section class="placeholder-view active">
          <h2>${route.title}</h2>
          <p>${route.desc}</p>
          <button type="button" id="backCalcBtn" class="btn-copy">Voltar para Calculadora</button>
        </section>
      `;
      viewSlot.querySelector('#backCalcBtn').addEventListener('click', () => this.navigate('calculadora'));
    }
  }
};