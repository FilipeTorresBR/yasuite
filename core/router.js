/**
 * Controle da Sidebar Colapsável e Roteador de Ferramentas
 */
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

        document.querySelectorAll('.anchor-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 860) {
                    document.body.classList.remove('mobile-menu-open');
                    backdrop.classList.remove('visible');
                }
            });
        });
    }
};

export const ToolRouter = {
    routes: {
        inicio: {
            title: 'Início',
            subtitle: ''
        },
        calculadora: {
            title: 'Calculadora de Execução Penal',
            subtitle: 'Cálculos de penas, frações, progressão de regime e datas.'
        },
    },

    init() {
        const navButtons = document.querySelectorAll('.nav-item[data-route]');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const routeKey = btn.getAttribute('data-route');
                this.navigate(routeKey);
                if (window.innerWidth <= 860) {
                    document.body.classList.remove('mobile-menu-open');
                    document.getElementById('globalBackdrop').classList.remove('visible');
                }
            });
        });

        document.getElementById('returnToCalcBtn').addEventListener('click', () => {
            this.navigate('calculadora');
        });
    },

    navigate(routeKey, targetCardId = null) {
        const route = this.routes[routeKey];
        if (!route) return;

        document.querySelectorAll('.nav-item[data-route]').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-route') === routeKey);
        });

        const homeContainer = document.getElementById('route-inicio');
        const toolHeader = document.getElementById('toolPageHeader');
        const calcContainer = document.getElementById('route-calculadora');
        const placeholder = document.getElementById('route-placeholder');
        const jumpBar = document.getElementById('quickJumpBar');
        const sidebarAnchors = document.getElementById('sidebarAnchorsGroup');

        if (routeKey === 'inicio') {
            homeContainer.style.display = 'flex';
            toolHeader.style.display = 'none';
            calcContainer.style.display = 'none';
            placeholder.classList.remove('active');
            sidebarAnchors.style.display = 'none';
            return;
        }

        homeContainer.style.display = 'none';
        toolHeader.style.display = 'block';
        document.getElementById('mainPageTitle').textContent = route.title;
        document.getElementById('mainPageSubtitle').textContent = route.subtitle;

        if (routeKey === 'calculadora') {
            calcContainer.style.display = 'block';
            placeholder.classList.remove('active');
            jumpBar.style.display = 'flex';
            sidebarAnchors.style.display = 'block';

            if (targetCardId) {
                requestAnimationFrame(() => {
                    const el = document.getElementById(targetCardId);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            }
        } else {
            calcContainer.style.display = 'none';
            placeholder.classList.add('active');
            jumpBar.style.display = 'none';
            sidebarAnchors.style.display = 'none';
            document.getElementById('placeholderTitle').textContent = route.title;
            document.getElementById('placeholderDesc').textContent = route.desc;
        }
    }
};