/**
 * Componente isolado de Previsão do Tempo com Cena Meteorológica Animada
 */
export class YasWeather {
  constructor(container) {
    this.container = typeof container === 'string'
      ? document.querySelector(container)
      : container;
  }

  mount() {
    if (!this.container) return;

    this.container.innerHTML = `
      <article class="widget-card" aria-label="Previsão do tempo">
        <div class="widget-header">
          <h2 class="widget-title">Previsão do Tempo</h2>
          <button type="button" id="refreshWeatherBtn" class="cal-nav-btn" title="Atualizar clima" style="display:inline-flex; align-items:center; gap:5px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-refresh-cw"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
            <span>Atualizar</span>
          </button>
        </div>

        <div id="weatherScene" class="weather-scene scene-partly" aria-hidden="true"></div>

        <div>
          <div class="weather-main">
            <div id="weatherIcon" class="weather-icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-sun"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>
            </div>
            <div>
              <div id="weatherTemp" class="weather-temp">--°C</div>
              <div id="weatherDesc" class="weather-desc">Obtendo condições...</div>
              <div id="weatherLoc" class="weather-location">Localizando...</div>
            </div>
          </div>

          <div class="weather-metrics">
            <div class="weather-metric-item">
              <div class="weather-metric-label">Mín / Máx</div>
              <div id="weatherMinMax" class="weather-metric-val">--° / --°</div>
            </div>
            <div class="weather-metric-item">
              <div class="weather-metric-label">Umidade</div>
              <div id="weatherHumidity" class="weather-metric-val">--%</div>
            </div>
            <div class="weather-metric-item">
              <div class="weather-metric-label">Vento</div>
              <div id="weatherWind" class="weather-metric-val">-- km/h</div>
            </div>
          </div>
        </div>
      </article>
    `;

    this.renderScene('partly');

    this.container.querySelector('#refreshWeatherBtn').addEventListener('click', () => {
      this.loadWeather(true);
    });

    this.loadWeather(false);
  }

  weatherCodeInfo(code) {
    const ic = (svgInner) => `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svgInner}</svg>`;

    if (code === 0) return { icon: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'), text: 'Céu limpo', scene: 'clear' };
    if (code <= 3) return { icon: ic('<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>'), text: 'Parcialmente nublado', scene: 'partly' };
    if (code <= 48) return { icon: ic('<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 17H7"/><path d="M17 21H9"/>'), text: 'Neblina / Névoa', scene: 'fog' };
    if (code <= 57) return { icon: ic('<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 19v1"/><path d="M8 14v1"/><path d="M16 19v1"/><path d="M16 14v1"/><path d="M12 21v1"/><path d="M12 16v1"/>'), text: 'Garoa leve', scene: 'drizzle' };
    if (code <= 67) return { icon: ic('<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>'), text: 'Chuva', scene: 'rain' };
    if (code <= 77) return { icon: ic('<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/>'), text: 'Neve', scene: 'snow' };
    if (code <= 82) return { icon: ic('<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>'), text: 'Pancadas de chuva', scene: 'rain' };
    if (code >= 95) return { icon: ic('<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>'), text: 'Trovoadas', scene: 'storm' };
    return { icon: ic('<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>'), text: 'Tempo estável', scene: 'partly' };
  }

  renderScene(type) {
    const sceneEl = this.container.querySelector('#weatherScene');
    if (!sceneEl) return;

    sceneEl.className = `weather-scene scene-${type}`;

    const sunSvg = `
      <g class="wx-sun-group">
        <circle class="wx-sun-halo" cx="76" cy="54" r="30" />
        <g class="wx-sun-rays">
          <line x1="76" y1="14" x2="76" y2="22" />
          <line x1="76" y1="86" x2="76" y2="94" />
          <line x1="36" y1="54" x2="44" y2="54" />
          <line x1="108" y1="54" x2="116" y2="54" />
          <line x1="48" y1="26" x2="54" y2="32" />
          <line x1="98" y1="76" x2="104" y2="82" />
          <line x1="104" y1="26" x2="98" y2="32" />
          <line x1="54" y1="76" x2="48" y2="82" />
        </g>
        <circle class="wx-sun-core" cx="76" cy="54" r="18" />
      </g>
    `;

    const cloudBackSvg = `
      <path class="wx-cloud wx-cloud-back" d="M150 74h56a15 15 0 0 0 2-29.8A22 22 0 0 0 166 39a17 17 0 0 0-16 35z" />
    `;

    const cloudMainSvg = `
      <path class="wx-cloud wx-cloud-main" d="M84 88h82a19 19 0 0 0 2-37.8A27 27 0 0 0 116 43a21 21 0 0 0-32 45z" />
    `;

    const rainDropsSvg = (heavy = false) => `
      <g class="wx-drops ${heavy ? 'heavy' : ''}">
        <line class="wx-drop d1" x1="98" y1="92" x2="93" y2="106" />
        <line class="wx-drop d2" x1="116" y1="92" x2="111" y2="106" />
        <line class="wx-drop d3" x1="134" y1="92" x2="129" y2="106" />
        <line class="wx-drop d4" x1="152" y1="92" x2="147" y2="106" />
        ${heavy ? `
          <line class="wx-drop d5" x1="107" y1="96" x2="102" y2="112" />
          <line class="wx-drop d6" x1="125" y1="96" x2="120" y2="112" />
          <line class="wx-drop d7" x1="143" y1="96" x2="138" y2="112" />
        ` : ''}
      </g>
    `;

    const snowFlakesSvg = `
      <g class="wx-snow">
        <circle class="wx-flake f1" cx="98" cy="94" r="2.6" />
        <circle class="wx-flake f2" cx="116" cy="92" r="2.2" />
        <circle class="wx-flake f3" cx="134" cy="95" r="2.8" />
        <circle class="wx-flake f4" cx="152" cy="92" r="2.2" />
        <circle class="wx-flake f5" cx="125" cy="98" r="2.4" />
      </g>
    `;

    const lightningSvg = `
      <polygon class="wx-bolt" points="128,84 117,104 126,104 121,122 140,99 130,99" />
    `;

    const fogLinesSvg = `
      <g class="wx-fog">
        <line class="wx-fog-line l1" x1="56" y1="54" x2="184" y2="54" />
        <line class="wx-fog-line l2" x1="72" y1="70" x2="204" y2="70" />
        <line class="wx-fog-line l3" x1="48" y1="86" x2="176" y2="86" />
        <line class="wx-fog-line l4" x1="68" y1="102" x2="196" y2="102" />
      </g>
    `;

    let innerSvg = '';
    switch (type) {
      case 'clear':
        innerSvg = `<g transform="translate(54, 12)">${sunSvg}</g>`;
        break;
      case 'drizzle':
        innerSvg = `${sunSvg}${cloudMainSvg}${rainDropsSvg(false)}`;
        break;
      case 'rain':
        innerSvg = `${cloudBackSvg}${cloudMainSvg}${rainDropsSvg(true)}`;
        break;
      case 'storm':
        innerSvg = `${cloudBackSvg}${cloudMainSvg}${lightningSvg}${rainDropsSvg(true)}`;
        break;
      case 'snow':
        innerSvg = `${cloudBackSvg}${cloudMainSvg}${snowFlakesSvg}`;
        break;
      case 'fog':
        innerSvg = `${fogLinesSvg}`;
        break;
      case 'partly':
      default:
        innerSvg = `${sunSvg}${cloudMainSvg}`;
        break;
    }

    sceneEl.innerHTML = `
      <svg viewBox="0 0 260 130" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        ${innerSvg}
      </svg>
    `;
  }

  async fetchWeatherCoords(lat, lon, locName) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Falha ao buscar clima');
    const data = await res.json();

    const curr = data.current;
    const daily = data.daily;
    const info = this.weatherCodeInfo(curr.weather_code);

    this.renderScene(info.scene);

    this.container.querySelector('#weatherIcon').innerHTML = info.icon;
    this.container.querySelector('#weatherTemp').textContent = `${Math.round(curr.temperature_2m)}°C`;
    this.container.querySelector('#weatherDesc').textContent = info.text;
    this.container.querySelector('#weatherLoc').textContent = locName;
    this.container.querySelector('#weatherMinMax').textContent = `${Math.round(daily.temperature_2m_min[0])}° / ${Math.round(daily.temperature_2m_max[0])}°`;
    this.container.querySelector('#weatherHumidity').textContent = `${Math.round(curr.relative_humidity_2m)}%`;
    this.container.querySelector('#weatherWind').textContent = `${Math.round(curr.wind_speed_10m)} km/h`;
  }

  loadWeather(manual = false) {
    const descEl = this.container.querySelector('#weatherDesc');
    const locEl = this.container.querySelector('#weatherLoc');
    if (manual) {
      descEl.textContent = 'Atualizando...';
    }

    const fallback = () => {
      this.fetchWeatherCoords(-3.7661, -49.6725, 'Tucuruí, PA').catch(() => {
        descEl.textContent = 'Indisponível offline';
        locEl.textContent = 'Sem conexão com previsão';
      });
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          this.fetchWeatherCoords(latitude, longitude, 'Sua localização atual').catch(fallback);
        },
        () => fallback(),
        { timeout: 5000 }
      );
    } else {
      fallback();
    }
  }
}