/**
 * Componente isolado de Previsão do Tempo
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
          <button type="button" id="refreshWeatherBtn" class="cal-nav-btn" title="Atualizar clima">Atualizar</button>
        </div>

        <div>
          <div class="weather-main">
            <div id="weatherIcon" class="weather-icon-box">⛅</div>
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

        this.container.querySelector('#refreshWeatherBtn').addEventListener('click', () => {
            this.loadWeather(true);
        });

        this.loadWeather(false);
    }

    weatherCodeInfo(code) {
        if (code === 0) return { icon: '☀️', text: 'Céu limpo' };
        if (code <= 3) return { icon: '⛅', text: 'Parcialmente nublado' };
        if (code <= 48) return { icon: '🌫️', text: 'Neblina / Névoa' };
        if (code <= 57) return { icon: '🌦️', text: 'Garoa leve' };
        if (code <= 67) return { icon: '🌧️', text: 'Chuva' };
        if (code <= 77) return { icon: '❄️', text: 'Neve' };
        if (code <= 82) return { icon: '🌦️', text: 'Pancadas de chuva' };
        if (code >= 95) return { icon: '⛈️', text: 'Trovoadas' };
        return { icon: '🌤️', text: 'Tempo estável' };
    }

    async fetchWeatherCoords(lat, lon, locName) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Falha ao buscar clima');
        const data = await res.json();

        const curr = data.current;
        const daily = data.daily;
        const info = this.weatherCodeInfo(curr.weather_code);

        this.container.querySelector('#weatherIcon').textContent = info.icon;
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