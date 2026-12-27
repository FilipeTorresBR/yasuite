/**
 * Gerenciador de Temas, Paletas (Claro/Escuro) e Padrões SVG de Fundo
 */
export const PatternLibrary = {
  none: {
    id: 'none',
    name: 'Sem padrão',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ban"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>`,
    buildSvg: () => ''
  },
  juridico: {
    id: 'juridico',
    name: 'Jurídico',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scale"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`,
    buildSvg: (c) => `
      <svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <!-- Balança da Justiça Detalhada -->
        <g transform="translate(24, 18)">
          <path d="M32 6v48M18 54h28M22 50h20" stroke-width="1.8"/>
          <path d="M10 16c12-4 32-4 44 0"/>
          <circle cx="32" cy="14" r="2.5" fill="${c}"/>
          <path d="M10 16l-7 16h14l-7-16zM3 32c0 5 14 5 14 0" fill="${c}" fill-opacity="0.1"/>
          <path d="M54 16l-7 16h14l-7-16zM47 32c0 5 14 5 14 0" fill="${c}" fill-opacity="0.1"/>
        </g>
        <!-- Símbolo Parágrafo Clássico -->
        <text x="148" y="64" font-family="Georgia, 'Times New Roman', serif" font-size="44" font-weight="bold" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="0.9">§</text>
        <!-- Coluna Dórica -->
        <g transform="translate(132, 122)">
          <rect x="6" y="4" width="36" height="5" rx="1.5"/>
          <path d="M10 9v38M18 9v38M24 9v38M30 9v38M38 9v38"/>
          <rect x="4" y="47" width="40" height="6" rx="1.5"/>
        </g>
        <!-- Martelo do Juiz (Malhete) -->
        <g transform="translate(26, 134) rotate(-25 26 26)">
          <rect x="14" y="8" width="24" height="12" rx="2.5" fill="${c}" fill-opacity="0.12"/>
          <line x1="12" y1="7" x2="12" y2="21" stroke-width="2"/>
          <line x1="40" y1="7" x2="40" y2="21" stroke-width="2"/>
          <path d="M26 20v24" stroke-width="2.4"/>
          <rect x="14" y="46" width="24" height="4" rx="1.5"/>
        </g>
        <!-- Estrelas / Pontos ornamentais -->
        <circle cx="110" cy="34" r="1.8" fill="${c}"/>
        <circle cx="102" cy="112" r="2" fill="${c}"/>
        <circle cx="195" cy="108" r="1.6" fill="${c}"/>
      </svg>`
  },
  barbie: {
    id: 'barbie',
    name: 'Barbie',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-crown"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>`,
    buildSvg: (c) => `
      <svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Silhueta Perfil Clássico Barbie com Rabo de Cavalo -->
        <g transform="translate(18, 12)">
          <path d="M 38.5 7.5 C 31.5 2.0 18.0 2.5 11.5 11.0 C 3.5 12.5 1.0 20.5 5.5 24.5 C 4.5 27.5 6.0 30.0 6.5 32.0 C 4.5 32.5 3.5 31.5 3.0 30.5 C 3.5 32.5 5.0 33.5 6.5 33.5 C 6.0 36.0 3.0 36.5 2.0 38.0 C 1.5 39.5 4.0 40.5 5.0 41.5 C 5.5 42.5 3.5 43.0 3.5 44.0 C 3.5 45.5 5.0 46.0 5.5 46.5 C 4.5 47.5 4.5 49.0 5.5 50.0 C 6.5 51.0 7.5 50.5 7.5 52.0 C 7.5 54.0 6.5 56.5 9.5 57.5 C 13.5 58.5 18.5 56.0 21.5 55.5 C 27.0 60.0 28.0 73.5 16.5 85.0 C 26.5 87.5 35.0 72.5 46.5 73.5 C 36.0 66.0 32.5 52.0 36.5 44.5 C 39.5 39.5 46.5 36.5 48.0 26.5 C 49.0 20.5 47.5 15.5 45.5 12.5 C 53.0 13.0 55.5 22.0 50.5 30.5 C 46.0 38.0 44.0 46.0 49.5 52.5 C 54.5 58.0 63.0 55.5 65.5 47.0 C 62.5 51.0 58.0 50.5 57.0 46.5 C 56.0 42.0 62.5 36.5 64.5 28.0 C 67.5 16.0 59.0 3.0 47.5 3.0 C 43.0 3.0 40.0 5.5 38.5 7.5 Z" fill="${c}" fill-opacity="0.14"/>
        </g>

        <!-- Coroa de Princesa com Joias -->
        <g transform="translate(124, 22)">
          <path d="M8 38l4-22 14 12 12-18 12 18 14-12 4 22H8z" fill="${c}" fill-opacity="0.15"/>
          <rect x="8" y="41" width="60" height="5" rx="2"/>
          <circle cx="12" cy="13" r="2" fill="${c}"/>
          <circle cx="38" cy="7" r="2.5" fill="${c}"/>
          <circle cx="64" cy="13" r="2" fill="${c}"/>
        </g>
        <!-- Diamante Lapidado -->
        <g transform="translate(130, 122)">
          <polygon points="16,6 44,6 56,22 30,52 4,22" fill="${c}" fill-opacity="0.1"/>
          <line x1="4" y1="22" x2="56" y2="22"/>
          <polyline points="16,6 22,22 30,52 38,22 44,6"/>
          <polyline points="22,22 30,6 38,22"/>
        </g>
        <!-- Scarpin / Salto Fino -->
        <g transform="translate(22, 126) rotate(-10 32 24)">
          <path d="M 18 6 C 10 12 7 20 11 27 C 15 34 15.5 44 15 55 L 17.5 55 C 17 44 17.5 32 21 30 C 24 28 26 35 27 44 C 28 53 32 56.5 41 56.5 C 50 56.5 59 54 62 52.5 C 62 50 53 46 45 43.5 C 41 45 36 45.5 33 42.5 C 30 39.5 29 29 26 20 C 24 14 21 9 18 6 Z" fill="${c}" fill-opacity="0.18"/>
        </g>
        <!-- Brilhos Y2K (Sparkles) -->
        <path d="M104 78c1 9 4 12 13 13-9 1-12 4-13 13-1-9-4-12-13-13 9-1 12-4 13-13z" fill="${c}" fill-opacity="0.25"/>
        <path d="M196 92c1 5 2 7 7 8-5 1-6 3-7 8-1-5-2-7-7-8 5-1 6-3 7-8z" fill="${c}"/>
        <path d="M84 188c1 5 2 7 7 8-5 1-6 3-7 8-1-5-2-7-7-8 5-1 6-3 7-8z" fill="${c}"/>
      </svg>`
  },
  harrypotter: {
    id: 'harrypotter',
    name: 'Harry Potter',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
    buildSvg: (c) => `
      <svg xmlns="http://www.w3.org/2000/svg" width="230" height="230" viewBox="0 0 230 230" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <!-- Chapéu Seletor -->
        <g transform="translate(18, 14)">
          <path fill-rule="evenodd" d="
            M 43 4 
            C 36 4 33 7 31 12 
            C 29 16 25 18 24 22 
            C 23 26 20 28 20 33 
            C 20 38 17 42 17 47 
            C 17 50 11 49 7 49 
            C 3 49 1 53 3 55 
            C 6 57 18 57 28 55 
            C 36 53 45 52 53 51 
            C 61 50 69 47 71 44 
            C 72 41 68 38 62 39 
            C 58 40 55 41 53 42 
            C 50 37 47 32 45 26 
            C 44 22 43 18 41 16 
            C 42 14 44 13 46 13 
            C 51 13 55 12 55 10 
            C 55 8 49 6 43 4 Z

            M 35 8 
            L 38 14 
            L 40 9 
            L 42 16 
            L 39 15 
            L 37 16 
            L 35 8 Z

            M 27 25 
            C 31 24 34 28 38 32 
            C 41 30 44 29 46 30 
            C 46 32 43 34 41 35 
            L 43 37 
            L 39 36 
            L 34 38 
            L 36 35 
            C 32 32 29 29 28 27 
            L 27 25 Z

            M 20 44 
            C 25 45 33 41 42 41 
            C 45 41 47 42 49 43 
            L 48 45 
            C 45 44 42 43 39 43 
            C 31 44 24 47 19 46 
            L 20 44 Z

            M 49 50 
            C 54 46 61 42 66 42 
            C 68 42 68 44 65 46 
            C 60 48 54 50 49 50 Z" 
            fill="${c}" fill-opacity="0.14"/>
        </g>

        <!-- Relíquias da Morte Ornamentadas -->
        <g transform="translate(132, 18)">
          <polygon points="36,4 4,58 68,58" fill="${c}" fill-opacity="0.08"/>
          <circle cx="36" cy="40" r="17.5"/>
          <line x1="36" y1="4" x2="36" y2="58" stroke-width="1.8"/>
        </g>
        <!-- Vassoura Nimbus 2000 / Firebolt -->
        <g transform="translate(122, 122)">
          <!-- Cerdas da vassoura (cauda aerodinâmica na ponta inferior esquerda) -->
          <path d="M 24 44 C 15 47 7 53 4 64 C 14 64 21 60 27 51 Z" fill="${c}" fill-opacity="0.22"/>
          <path d="M 24 44 C 15 47 7 53 4 64 C 14 64 21 60 27 51" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Nervuras das cerdas -->
          <path d="M 22 48 L 10 58 M 24 50 L 14 60" stroke-width="0.9" stroke-opacity="0.55" stroke-linecap="round"/>

          <!-- Cabo de madeira curvado (perfil clássico da Nimbus) -->
          <path d="M 26 46 L 38 38 C 43 35 45 29 45 24 L 74 6 C 77 5 79 7 77 10 L 48 28 C 47 34 44 40 39 43 L 28 50 Z" fill="${c}" fill-opacity="0.22"/>
          <path d="M 26 46 L 38 38 C 43 35 45 29 45 24 L 74 6 C 77 5 79 7 77 10 L 48 28 C 47 34 44 40 39 43 L 28 50" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Dois anéis metálicos de amarração e fio solto -->
          <ellipse cx="24.5" cy="46.5" rx="1.8" ry="3.8" transform="rotate(-35 24.5 46.5)" fill="${c}" fill-opacity="0.35"/>
          <ellipse cx="27.5" cy="44.5" rx="1.8" ry="3.8" transform="rotate(-35 27.5 44.5)" fill="${c}" fill-opacity="0.35"/>
          <path d="M 29 47 C 32 49 31 53 33 54 C 34 54.5 34.5 53.5 33.5 53" fill="none" stroke-width="1.1" stroke-linecap="round"/>
        </g>

        <!-- Óculos e Raio (Harry Potter) -->
        <g transform="translate(20, 126)">
          <!-- Cicatriz em formato de raio sólido acima da lente esquerda -->
          <path d="M 27 4 L 33 5 L 36 16 L 33 16 L 37 26 L 26 14 L 30 14 Z" fill="${c}" fill-opacity="0.62" stroke="none"/>
          
          <!-- Lentes redondas com aro mais encorpado -->
          <circle cx="22" cy="44" r="13" fill="none" stroke-width="3.2"/>
          <circle cx="56" cy="44" r="13" fill="none" stroke-width="3.2"/>
          
          <!-- Ponte curva entre as lentes -->
          <path d="M 35 44 C 37 40.5 41 40.5 43 44" fill="none" stroke-width="3.2" stroke-linecap="round"/>
          
          <!-- Hastes laterais (dobradiças da armação) -->
          <line x1="5" y1="44" x2="9" y2="44" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="69" y1="44" x2="73" y2="44" stroke-width="3.2" stroke-linecap="round"/>
        </g>

        <!-- Estrelas Mágicas -->
        <path d="M108 82l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="${c}"/>
        <circle cx="198" cy="96" r="2" fill="${c}"/>
        <circle cx="96" cy="196" r="1.8" fill="${c}"/>
      </svg>`
  },
  kuromi: {
    id: 'kuromi',
    name: 'Kuromi',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-skull"><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/></svg>`,
    buildSvg: (c) => `
      <svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- 1. Silhueta Cabeça Kuromi com Capuz e Caveirinha Detalhada (Superior Esquerdo) -->
        <g transform="translate(14, 12)">
          <path d="M 19 42 L 13 16 C 12.5 14 14.5 13 16.5 14 L 36 24 C 37.5 24.8 38 26 38 28 C 44 26.5 50 26.5 56 28 C 56 26 56.5 24.8 58 24 L 77.5 14 C 79.5 13 81.5 14 81 16 L 75 42 C 74.5 44 73.5 45 71.5 46 C 74 51 74 57 70.5 62 C 64.5 70 55 73 47 73 C 39 73 29.5 70 23.5 62 C 20 57 20 51 22.5 46 C 20.5 45 19.5 44 19 42 Z" fill="${c}" fill-opacity="0.18"/>
          <circle cx="12.5" cy="12.5" r="4.5" fill="${c}" fill-opacity="0.32"/>
          <circle cx="81.5" cy="12.5" r="4.5" fill="${c}" fill-opacity="0.32"/>
          <path d="M 33 49 L 47 55 L 61 49 C 68 53 68 62 61 67 C 54 71 40 71 33 67 C 26 62 26 53 33 49 Z" fill="${c}" fill-opacity="0.08"/>
          <ellipse cx="35.5" cy="59" rx="2.6" ry="4.4" fill="${c}" fill-opacity="0.55" stroke="none"/>
          <ellipse cx="58.5" cy="59" rx="2.6" ry="4.4" fill="${c}" fill-opacity="0.55" stroke="none"/>
          <ellipse cx="47" cy="64.5" rx="2.4" ry="1.6" fill="${c}" fill-opacity="0.55" stroke="none"/>
          <path d="M 40 41 C 40 36.5 54 36.5 54 41 C 54 43.5 52 45 50.5 45.5 L 50.5 48 L 43.5 48 L 43.5 45.5 C 42 45 40 43.5 40 41 Z" fill="${c}" fill-opacity="0.35"/>
          <circle cx="44.3" cy="41.2" r="1.4" fill="${c}" stroke="none"/>
          <circle cx="49.7" cy="41.2" r="1.4" fill="${c}" stroke="none"/>
        </g>

        <!-- 2. Coração com Asas de Morcego e Laço (Superior Direito) -->
        <g transform="translate(114, 20)">
          <path d="M 28 24 C 19 13 8 13 2 20 C 7 21 10 24 11 28 C 14 25 18 25 20 28 C 23 26 26 26 28 29 Z" fill="${c}" fill-opacity="0.12"/>
          <path d="M 64 24 C 73 13 84 13 90 20 C 85 21 82 24 81 28 C 78 25 74 25 72 28 C 69 26 66 26 64 29 Z" fill="${c}" fill-opacity="0.12"/>
          <path d="M 46 47 C 34 38 26 30 26 21 A 10.5 10.5 0 0 1 46 16 A 10.5 10.5 0 0 1 66 21 C 66 30 58 38 46 47 Z" fill="${c}" fill-opacity="0.22"/>
          <path d="M 32 19 C 32 16 35 14 38 14" stroke-width="1.3" stroke-opacity="0.6"/>
        </g>

        <!-- 3. Morcego Kawaii Gótico (Inferior Esquerdo) -->
        <g transform="translate(14, 124)">
          <path d="M 32 34 C 22 22 8 20 2 28 C 7 29 10 33 11 38 C 15 35 19 35 22 39 C 25 36 29 36 32 40 Z" fill="${c}" fill-opacity="0.14"/>
          <path d="M 52 34 C 62 22 76 20 82 28 C 77 29 74 33 73 38 C 69 35 65 35 62 39 C 59 36 55 36 52 40 Z" fill="${c}" fill-opacity="0.14"/>
          <path d="M 32 35 C 23 28 14 27 8 29 M 52 35 C 61 28 70 27 76 29" stroke-width="1" stroke-opacity="0.5"/>
          <path d="M 34 27 L 32 17 L 39 24 Z" fill="${c}" fill-opacity="0.22"/>
          <path d="M 50 27 L 52 17 L 45 24 Z" fill="${c}" fill-opacity="0.22"/>
          <ellipse cx="42" cy="36" rx="11.5" ry="12.5" fill="${c}" fill-opacity="0.18"/>
          <circle cx="38" cy="34.5" r="2" fill="${c}" fill-opacity="0.55" stroke="none"/>
          <circle cx="46" cy="34.5" r="2" fill="${c}" fill-opacity="0.55" stroke="none"/>
          <path d="M 39.5 39.5 L 40.5 41.5 L 41.5 39.5 M 42.5 39.5 L 43.5 41.5 L 44.5 39.5" stroke-width="1.2"/>
          <path d="M 38 48 L 37 51 M 46 48 L 47 51" stroke-width="1.5"/>
        </g>

        <!-- 4. Duas Caveirinhas Kawaii Sobrepostas (Inferior Direito) -->
        <g transform="translate(118, 118)">
          <g transform="translate(46, 46) rotate(8)">
            <path d="M -21 -2 C -22 -16 -10 -24 2 -24 C 14 -24 24 -15 23 -1 C 22 7 17 12 11 14 L 11 20 C 11 22 9 23 7 23 C 5 23 4 22 4 20 L 4 17 L 3 20 C 3 22 1 23 -1 23 C -3 23 -4 22 -4 20 L -4 17 L -5 20 C -5 22 -7 23 -9 23 C -11 23 -12 22 -12 20 L -12 14 C -17 12 -21 7 -21 -2 Z" fill="${c}" fill-opacity="0.16" stroke-width="2.1"/>
            <path d="M -13 2 C -12 -3 -6 -3 -5 2" fill="none" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M 6 2 C 7 -3 13 -3 14 2" fill="none" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <g transform="translate(27, 25) rotate(14)">
            <path d="M -22 -2 C -23 -17 -10 -25 2 -25 C 14 -25 25 -16 24 -1 C 23 7 18 12 12 14 L 12 20 C 12 22 10 23 8 23 C 6 23 5 22 5 20 L 5 17 L 4 20 C 4 22 2 23 0 23 C -2 23 -3 22 -3 20 L -3 17 L -4 20 C -4 22 -6 23 -8 23 C -10 23 -11 22 -11 20 L -11 14 C -17 12 -22 7 -22 -2 Z" fill="${c}" fill-opacity="0.22" stroke-width="2.2"/>
            <path d="M -10 6 C -14 3 -16 0 -16 -2.5 C -16 -4.5 -14.5 -6 -12.5 -6 C -11 -6 -10 -5 -10 -4 C -10 -5 -9 -6 -7.5 -6 C -5.5 -6 -4 -4.5 -4 -2.5 C -4 0 -6 3 -10 6 Z" fill="${c}" fill-opacity="0.6" stroke="none"/>
            <path d="M 9 6 C 5 3 3 0 3 -2.5 C 3 -4.5 4.5 -6 6.5 -6 C 8 -6 9 -5 9 -4 C 9 -5 10 -6 11.5 -6 C 13.5 -6 15 -4.5 15 -2.5 C 15 0 13 3 9 6 Z" fill="${c}" fill-opacity="0.6" stroke="none"/>
          </g>
        </g>

        <!-- Detalhes de Preenchimento -->
        <path d="M 108 94 L 110.5 101.5 L 118 104 L 110.5 106.5 L 108 114 L 105.5 106.5 L 98 104 L 105.5 101.5 Z" fill="${c}" fill-opacity="0.35" stroke="none"/>
        <path d="M 94 74 L 95.5 78.5 L 100 80 L 95.5 81.5 L 94 86 L 92.5 81.5 L 88 80 L 92.5 78.5 Z" fill="${c}" fill-opacity="0.25" stroke="none"/>
        <circle cx="126" cy="82" r="2" fill="${c}" fill-opacity="0.35" stroke="none"/>
        <circle cx="102" cy="134" r="1.8" fill="${c}" fill-opacity="0.3" stroke="none"/>
        <circle cx="198" cy="100" r="2" fill="${c}" fill-opacity="0.3" stroke="none"/>
        <circle cx="14" cy="102" r="1.8" fill="${c}" fill-opacity="0.3" stroke="none"/>
      </svg>`
  },
  onepiece: {
    id: 'onepiece',
    name: 'One Piece',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-anchor"><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/></svg>`,
    buildSvg: (c) => `
      <svg xmlns="http://www.w3.org/2000/svg" width="230" height="230" viewBox="0 0 230 230" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Chapéu de Palha (Luffy - One Piece) -->
        <g transform="translate(16, 14)">
          <path d="M 14 48 C 2 58 2 66 16 66 C 34 66 64 50 76 34 C 84 23 80 16 64 20" fill="${c}" fill-opacity="0.12"/>
          <path d="M 14 48 C 2 58 2 66 16 66 C 34 66 64 50 76 34 C 84 23 80 16 64 20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 16 44 C 10 26 22 8 42 8 C 54 8 61 14 63 22" fill="${c}" fill-opacity="0.16"/>
          <path d="M 16 44 C 10 26 22 8 42 8 C 54 8 61 14 63 22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 14 43 C 12 44 13 47 16 48 C 15 50 17 52 21 52 C 36 52 56 39 66 25 C 67 23 65 21 63 22 C 53 35 33 45 16 44 Z" fill="${c}" fill-opacity="0.34"/>
          <path d="M 14 43 C 12 44 13 47 16 48 C 15 50 17 52 21 52 C 36 52 56 39 66 25 C 67 23 65 21 63 22 C 53 35 33 45 16 44 Z" fill="none" stroke-linejoin="round"/>
          <path d="M 16 48 L 22 47.5" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M 19 37 L 19 40 M 22 36 L 22 39 M 25 38 L 25 40 M 15 58 C 19 59 24 58 28 56 M 18 61 C 21 61 24 61 26 60 M 68 25 C 69 27 69 29 68 31" stroke-width="0.9" stroke-opacity="0.55" stroke-linecap="round"/>
        </g>

        <!-- Jolly Roger dos Chapéus de Palha (One Piece) -->
        <g transform="translate(128, 14)">
          <path d="M 22 25 L 13 16 C 11 14 7 14 5 16 C 3 18 4 21 6 22 C 3 23 3 27 5 29 C 7 31 11 31 13 29 L 20 36" fill="${c}" fill-opacity="0.10" stroke-width="1.8"/>
          <path d="M 58 25 L 67 16 C 69 14 73 14 75 16 C 77 18 76 21 74 22 C 77 23 77 27 75 29 C 73 31 69 31 67 29 L 60 36" fill="${c}" fill-opacity="0.10" stroke-width="1.8"/>
          <path d="M 22 53 L 13 62 C 11 64 7 64 5 62 C 3 60 4 57 6 56 C 3 55 3 51 5 49 C 7 47 11 47 13 49 L 19 43" fill="${c}" fill-opacity="0.10" stroke-width="1.8"/>
          <path d="M 58 53 L 67 62 C 69 64 73 64 75 62 C 77 60 76 57 74 56 C 77 55 77 51 75 49 C 73 47 69 47 67 49 L 61 43" fill="${c}" fill-opacity="0.10" stroke-width="1.8"/>
          <path d="M 27 47 C 27 61 33 66 40 66 C 47 66 53 61 53 47" fill="${c}" fill-opacity="0.08" stroke-width="1.8"/>
          <path d="M 28 53 C 35 55 45 55 52 53 M 30 58 C 36 60 44 60 50 58" stroke-width="1.2"/>
          <line x1="40" y1="49" x2="40" y2="65" stroke-width="1.2"/>
          <line x1="34" y1="49" x2="34.5" y2="64" stroke-width="1.2"/>
          <line x1="46" y1="49" x2="45.5" y2="64" stroke-width="1.2"/>
          <path d="M 21 33 C 20 45 29 51 40 51 C 51 51 60 45 59 33" fill="${c}" fill-opacity="0.08" stroke-width="1.8"/>
          <circle cx="31.5" cy="39.5" r="4.8" fill="${c}" fill-opacity="0.45" stroke="none"/>
          <circle cx="48.5" cy="39.5" r="4.8" fill="${c}" fill-opacity="0.45" stroke="none"/>
          <ellipse cx="40" cy="45.5" rx="2.1" ry="1.5" fill="${c}" fill-opacity="0.45" stroke="none"/>
          <path d="M 21 29 C 22 16 30 11 40 11 C 50 11 58 16 59 29 Z" fill="${c}" fill-opacity="0.16" stroke-width="1.8"/>
          <path d="M 28 21 L 30 18 M 31 22 L 33 18 M 34 22 L 35.5 19.5 M 48 19.5 L 49.5 22 M 51 18 L 53 21" stroke-width="1.3"/>
          <path d="M 20.5 29 L 59.5 29 L 60.5 32.5 L 19.5 32.5 Z" fill="${c}" fill-opacity="0.36" stroke-width="1.5"/>
          <rect x="11" y="32" width="58" height="3.8" rx="1.9" fill="${c}" fill-opacity="0.22" stroke-width="1.7"/>
        </g>

        <!-- Akuma no Mi / Gomu Gomu no Mi (One Piece) -->
        <g transform="translate(128, 124)">
          <path d="M 38 19 C 24 19 14 29 14 43 C 14 57 25 67 40 67 C 55 67 66 57 66 43 C 66 29 56 19 42 19 Z" fill="${c}" fill-opacity="0.16" stroke-width="1.8"/>
          <path d="M 16 49 C 21 60 31 65 44 65 C 55 65 62 58 65 48 C 60 56 51 60 39 60 C 28 60 20 56 16 49 Z" fill="${c}" fill-opacity="0.14" stroke="none"/>
          <path d="M 40 23 L 40 13 C 34 14 27 13 22 11 C 20 10 19 12 21 13 C 20 14 18 13 18 11 C 18 9 20 8 22 9 C 28 11 35 12 42 10 C 48 8 55 5 61 7 C 66 8 68 14 64 17 C 61 19 57 17 58 14 C 59 12 61 12 62 14" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="40" cy="23.5" r="2.2" fill="${c}" fill-opacity="0.25" stroke-width="1.2"/>
          <path d="M 33 21 C 26 21 21 26 22 32 C 23 36 27 38 30 36 C 32 34 31 31 28 31 C 26 31 25 33 26 34" fill="none" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M 45 21 C 52 21 57 25 57 31 C 57 35 53 38 50 36 C 48 34 49 31 52 31 C 54 31 55 33 54 34" fill="none" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M 38 32 C 33 34 31 40 34 45 C 37 49 43 49 45 45 C 47 42 44 39 41 40 C 39 41 39 43 41 44" fill="none" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M 16 37 C 16 44 20 49 26 48 C 30 47 31 43 29 41 C 27 39 24 41 25 43" fill="none" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M 64 36 C 64 43 60 48 54 47 C 50 46 49 42 51 40 C 53 38 56 40 55 42" fill="none" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M 22 54 C 25 60 32 62 37 59 C 40 57 40 53 37 52 C 35 51 33 53 34 55" fill="none" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M 58 53 C 55 59 48 62 43 59 C 40 57 40 53 43 52 C 45 51 47 53 46 55" fill="none" stroke-width="1.4" stroke-linecap="round"/>
        </g>

        <!-- Figura de Proa / Going Merry (One Piece) -->
        <g transform="translate(22, 124)">
          <path d="M 27 25 C 16 14 2 22 4 36 C 5 44 12 49 17 50" fill="${c}" fill-opacity="0.22" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 45 25 C 56 14 70 22 68 36 C 67 44 60 49 55 50" fill="${c}" fill-opacity="0.22" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 16 44 C 12 41 10 36 11 32 L 13 35" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 56 44 C 60 41 62 36 61 32 L 59 35" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="36" cy="43" r="21" fill="${c}" fill-opacity="0.08" stroke-width="1.8"/>
          <ellipse cx="22.5" cy="39" rx="3.8" ry="5.5" transform="rotate(-12 22.5 39)" fill="none" stroke-width="1.5"/>
          <ellipse cx="22.5" cy="39" rx="2" ry="3.4" transform="rotate(-12 22.5 39)" fill="${c}" fill-opacity="0.5" stroke="none"/>
          <ellipse cx="49.5" cy="39" rx="3.8" ry="5.5" transform="rotate(12 49.5 39)" fill="none" stroke-width="1.5"/>
          <ellipse cx="49.5" cy="39" rx="2" ry="3.4" transform="rotate(12 49.5 39)" fill="${c}" fill-opacity="0.5" stroke="none"/>
          <path d="M 31 44 L 36 48.5 L 41 44" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="36" y1="48.5" x2="36" y2="54.5" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M 22 52 C 21 57 29 59 36 54.5 C 43 59 51 57 50 52" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>`
  }
};

export const ThemeManager = {
  STORAGE_KEY: 'exec_penal_theme_v6',

  presets: [
    {
      id: 'papel-grafite',
      name: 'Papel & Grafite',
      brandImage: './images/yasuite.png',
      favicon: './images/favicon.png',
      brandScale: 0.9,
      brandMark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4l7 9 7-9"/><path d="M12 13v7"/><circle cx="17.5" cy="17.5" r="1.5" fill="currentColor" stroke="none"/></svg>`,
      brandSub: 'Suíte de Cálculos',
      pattern: 'juridico',
      patternOpacity: 0.04,
      patternSize: 140,
      patternSpacing: 0,
      patternRotation: 0,
      defaultMode: 'light',
      light: {
        '--bg-app': '#f8f9fa',
        '--bg-sidebar': '#f1f3f5',
        '--bg-surface': '#ffffff',
        '--bg-subtle': '#f4f5f7',
        '--text-primary': '#111827',
        '--text-secondary': '#4b5563',
        '--text-muted': '#6b7280',
        '--accent': '#1e293b',
        '--accent-fg': '#ffffff',
        '--border-subtle': '#e5e7eb',
        '--border-strong': '#d1d5db',
        '--input-bg': '#ffffff',
        '--pattern-color': '#1e293b'
      },
      dark: {
        '--bg-app': '#0f1115',
        '--bg-sidebar': '#14171d',
        '--bg-surface': '#181c23',
        '--bg-subtle': '#1f242d',
        '--text-primary': '#f3f4f6',
        '--text-secondary': '#9ca3af',
        '--text-muted': '#6b7280',
        '--accent': '#e5e7eb',
        '--accent-fg': '#111827',
        '--border-subtle': '#272c37',
        '--border-strong': '#373e4d',
        '--input-bg': '#12151b',
        '--pattern-color': '#9ca3af'
      }
    },
    {
      id: 'barbie',
      name: 'Barbie',
      brandImage: './images/yasuite-barbie.png',
      favicon: './images/favicon-barbie.png',
      brandScale: 1.18,
      brandMark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>`,
      brandSub: 'Dreamhouse Suite',
      pattern: 'barbie',
      patternOpacity: 0.16,
      patternSize: 150,
      patternSpacing: 20,
      patternRotation: -15,
      defaultMode: 'light',
      light: {
        '--bg-app': '#fff0f7',
        '--bg-sidebar': '#ffe0ef',
        '--bg-surface': '#ffffff',
        '--bg-subtle': '#fce7f3',
        '--text-primary': '#500724',
        '--text-secondary': '#831843',
        '--text-muted': '#be185d',
        '--accent': '#e0218a',
        '--accent-fg': '#ffffff',
        '--border-subtle': '#fbcfe8',
        '--border-strong': '#f472b6',
        '--input-bg': '#fff9fc',
        '--pattern-color': '#e0218a'
      },
      dark: {
        '--bg-app': '#170c13',
        '--bg-sidebar': '#1f101a',
        '--bg-surface': '#281522',
        '--bg-subtle': '#331a2b',
        '--text-primary': '#fdf2f8',
        '--text-secondary': '#f9a8d4',
        '--text-muted': '#f472b6',
        '--accent': '#f43f9e',
        '--accent-fg': '#ffffff',
        '--border-subtle': '#4a213c',
        '--border-strong': '#702c59',
        '--input-bg': '#1b0e17',
        '--pattern-color': '#f472b6'
      }
    },
    {
      id: 'harry-potter',
      name: 'Harry Potter',
      brandImage: './images/yasuite-hp.png',
      favicon: './images/favicon-hp.png',
      brandScale: 1.08,
      brandMark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
      brandSub: 'Hogwarts Edition',
      pattern: 'harrypotter',
      patternOpacity: 0.16,
      patternSize: 150,
      patternSpacing: 20,
      patternRotation: -15,
      defaultMode: 'light',
      light: {
        '--bg-app': '#f6f0e2',
        '--bg-sidebar': '#ebe1cc',
        '--bg-surface': '#fcf9f2',
        '--bg-subtle': '#f1e8d4',
        '--text-primary': '#2a1612',
        '--text-secondary': '#5c3a2e',
        '--text-muted': '#7c5848',
        '--accent': '#740001',
        '--accent-fg': '#f5d061',
        '--border-subtle': '#dfd2b8',
        '--border-strong': '#c4ae84',
        '--input-bg': '#ffffff',
        '--pattern-color': '#740001'
      },
      dark: {
        '--bg-app': '#140d0c',
        '--bg-sidebar': '#1c1211',
        '--bg-surface': '#241715',
        '--bg-subtle': '#2f1e1b',
        '--text-primary': '#f7efe2',
        '--text-secondary': '#d6c1a9',
        '--text-muted': '#a88f76',
        '--accent': '#d3a625',
        '--accent-fg': '#2a0808',
        '--border-subtle': '#422824',
        '--border-strong': '#663c35',
        '--input-bg': '#180f0e',
        '--pattern-color': '#d3a625'
      }
    },
    {
      id: 'one-piece',
      name: 'One Piece',
      brandImage: './images/yasuite-op.png',
      favicon: './images/favicon-op.png',
      brandScale: 1.0,
      brandMark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/></svg>`,
      brandSub: 'Grand Line Suite',
      pattern: 'onepiece',
      patternOpacity: 0.16,
      patternSize: 150,
      patternSpacing: 20,
      patternRotation: -15,
      defaultMode: 'light',
      light: {
        '--bg-app': '#f0f6fc',
        '--bg-sidebar': '#e1ecf7',
        '--bg-surface': '#ffffff',
        '--bg-subtle': '#e8f1fa',
        '--text-primary': '#0f2942',
        '--text-secondary': '#335475',
        '--text-muted': '#577899',
        '--accent': '#dc2626',
        '--accent-fg': '#ffffff',
        '--border-subtle': '#cde0f2',
        '--border-strong': '#9ec2e6',
        '--input-bg': '#ffffff',
        '--pattern-color': '#1d4ed8'
      },
      dark: {
        '--bg-app': '#0a131f',
        '--bg-sidebar': '#0f1b2b',
        '--bg-surface': '#142438',
        '--bg-subtle': '#1b2f47',
        '--text-primary': '#f0f7ff',
        '--text-secondary': '#b6d0eb',
        '--text-muted': '#7ca2c9',
        '--accent': '#ef4444',
        '--accent-fg': '#ffffff',
        '--border-subtle': '#243e5c',
        '--border-strong': '#345882',
        '--input-bg': '#0c1624',
        '--pattern-color': '#38bdf8'
      }
    },
    {
      id: 'kuromi',
      name: 'Kuromi',
      brandImage: './images/yasuite-kuromi.png',
      favicon: './images/favicon-kuromi.png',
      brandScale: 1.0,
      brandMark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/></svg>`,
      brandSub: 'Gothic Punk Suite',
      pattern: 'kuromi',
      patternOpacity: 0.16,
      patternSize: 150,
      patternSpacing: 20,
      patternRotation: -15,
      defaultMode: 'dark',
      dark: {
        '--bg-app': '#13111a',
        '--bg-sidebar': '#191624',
        '--bg-surface': '#1f1b2e',
        '--bg-subtle': '#28223b',
        '--text-primary': '#faf5ff',
        '--text-secondary': '#d8b4fe',
        '--text-muted': '#a78bfa',
        '--accent': '#ec4899',
        '--accent-fg': '#ffffff',
        '--border-subtle': '#362d52',
        '--border-strong': '#584687',
        '--input-bg': '#15121f',
        '--pattern-color': '#c084fc'
      }
    }
  ],

  editableLabels: [
    { key: '--accent', label: 'Cor de destaque' },
    { key: '--accent-fg', label: 'Texto sobre destaque' },
    { key: '--pattern-color', label: 'Cor dos ícones SVG' },
    { key: '--bg-app', label: 'Fundo da página' },
    { key: '--bg-sidebar', label: 'Fundo do menu lateral' },
    { key: '--bg-surface', label: 'Fundo dos cartões' },
    { key: '--bg-subtle', label: 'Fundo sutil / resultados' },
    { key: '--input-bg', label: 'Fundo dos campos' },
    { key: '--text-primary', label: 'Texto principal' },
    { key: '--text-secondary', label: 'Texto secundário' },
    { key: '--border-subtle', label: 'Bordas finas' },
    { key: '--border-strong', label: 'Bordas dos campos' }
  ],

  currentThemeId: 'papel-grafite',
  currentMode: 'light',
  currentVars: {},
  currentPattern: 'none',
  currentOpacity: 0.05,
  currentSize: 140,
  currentSpacing: 0,
  currentRotation: 0,
  onNotify: null,
  onCopy: null,

  init({ onNotify, onCopy } = {}) {
    this.onNotify = onNotify || (() => {});
    this.onCopy = onCopy || (() => {});

    this.ensureExtraSliders();

    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.currentThemeId = parsed.themeId || 'papel-grafite';
        this.currentMode = parsed.mode || 'light';
        this.currentPattern = parsed.pattern || 'none';
        this.currentOpacity = parsed.patternOpacity ?? 0.05;
        this.currentSize = parsed.patternSize ?? 140;
        this.currentSpacing = parsed.patternSpacing ?? 0;
        this.currentRotation = parsed.patternRotation ?? 0;
        this.apply(parsed.vars || this.presets[0].light, false);
      } catch {
        this.applyPreset(this.presets[0], false);
      }
    } else {
      this.applyPreset(this.presets[0], false);
    }

    this.renderPresets();
    this.renderPatternButtons();
    this.renderColorInputs();
    this.syncControlsUI();
    this.bindEvents();
  },

  ensureExtraSliders() {
    const box = document.querySelector('.slider-control-box');
    if (!box) return;

    if (!document.getElementById('patternSpacingSlider')) {
      const spRow = document.createElement('div');
      spRow.className = 'slider-row';
      spRow.innerHTML = `
        <div class="slider-label-row">
          <span>Espaçamento</span>
          <strong id="patternSpacingVal">0px</strong>
        </div>
        <input type="range" id="patternSpacingSlider" min="0" max="240" step="10" value="0" />
      `;
      box.appendChild(spRow);
    }

    if (!document.getElementById('patternRotationSlider')) {
      const rotRow = document.createElement('div');
      rotRow.className = 'slider-row';
      rotRow.innerHTML = `
        <div class="slider-label-row">
          <span>Inclinação</span>
          <strong id="patternRotationVal">0°</strong>
        </div>
        <input type="range" id="patternRotationSlider" min="-45" max="45" step="5" value="0" />
      `;
      box.appendChild(rotRow);
    }
  },

  applyPreset(preset, save = true, forcedMode = null) {
    this.currentThemeId = preset.id;
    let targetMode = forcedMode || this.currentMode || preset.defaultMode;
    if (targetMode === 'light' && !preset.light) targetMode = 'dark';
    if (targetMode === 'dark' && !preset.dark) targetMode = 'light';

    this.currentMode = targetMode;
    this.currentPattern = preset.pattern || 'none';
    this.currentOpacity = preset.patternOpacity ?? 0.08;
    this.currentSize = preset.patternSize ?? 140;
    this.currentSpacing = preset.patternSpacing ?? 0;
    this.currentRotation = preset.patternRotation ?? 0;

    const palette = preset[targetMode] || preset.dark || preset.light;
    this.apply(palette, save);
    this.syncControlsUI();
  },

  switchMode(newMode) {
    const preset = this.presets.find(p => p.id === this.currentThemeId) || this.presets[0];
    if (!preset[newMode]) return;
    this.currentMode = newMode;
    this.apply(preset[newMode], true);
    this.syncControlsUI();
    this.onNotify(`Modo ${newMode === 'dark' ? 'Escuro' : 'Claro'} ativado.`);
  },

  apply(varsObj, save = true) {
    this.currentVars = { ...this.currentVars, ...varsObj };
    const root = document.documentElement;
    Object.entries(this.currentVars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });

    if (this.currentVars['--accent']) {
      root.style.setProperty('--accent-hover', this.currentVars['--accent']);
      root.style.setProperty('--accent-soft', this.hexToRgba(this.currentVars['--accent'], 0.12));
    }

    this.updateWallpaper();
    this.updateFavicon();

    document.querySelectorAll('[data-theme-var]').forEach(inp => {
      const key = inp.getAttribute('data-theme-var');
      if (this.currentVars[key]) {
        inp.value = this.currentVars[key];
        const hexSpan = inp.parentElement.querySelector('.color-var-hex');
        if (hexSpan) hexSpan.textContent = this.currentVars[key];
      }
    });

    if (save) {
      this.persist();
    }
  },

  updateWallpaper() {
    const layer = document.getElementById('wallpaperLayer');
    const root = document.documentElement;
    root.style.setProperty('--pattern-opacity', this.currentOpacity);

    const pat = PatternLibrary[this.currentPattern];
    if (!pat || pat.id === 'none' || this.currentOpacity <= 0) {
      layer.style.backgroundImage = 'none';
      return;
    }

    const strokeColor = this.currentVars['--pattern-color'] || this.currentVars['--accent'] || '#1e293b';
    const rawSvg = pat.buildSvg(strokeColor).trim();

    const openTagMatch = rawSvg.match(/^<svg([^>]*)>/i);
    const openAttrs = openTagMatch ? openTagMatch[1] : '';
    const vbMatch = openAttrs.match(/viewBox\s*=\s*"0\s+0\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)"/i);
    const baseW = vbMatch ? parseFloat(vbMatch[1]) : 220;
    const baseH = vbMatch ? parseFloat(vbMatch[2]) : 220;

    const inheritedAttrs = openAttrs
      .replace(/(?:^|\s+)(?:xmlns|width|height|viewBox)\s*=\s*"[^"]*"/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const innerContent = rawSvg
      .replace(/^<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');

    const spacing = Number(this.currentSpacing) || 0;
    const rotation = Number(this.currentRotation) || 0;
    const tileW = baseW + spacing;
    const tileH = baseH + spacing;
    const offsetX = spacing / 2;
    const offsetY = spacing / 2;
    const centerX = tileW / 2;
    const centerY = tileH / 2;

    const composedSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tileW}" height="${tileH}" viewBox="0 0 ${tileW} ${tileH}" ${inheritedAttrs}><g transform="rotate(${rotation} ${centerX} ${centerY}) translate(${offsetX} ${offsetY})">${innerContent}</g></svg>`;

    const scaleFactor = (Number(this.currentSize) || 140) / baseW;
    const renderedTileSize = Math.round(tileW * scaleFactor);
    root.style.setProperty('--pattern-size', `${renderedTileSize}px`);
    layer.style.backgroundSize = `${renderedTileSize}px ${renderedTileSize}px`;

    const encoded = encodeURIComponent(composedSvg)
      .replace(/'/g, '%27')
      .replace(/"/g, '%22');
    layer.style.backgroundImage = `url("data:image/svg+xml,${encoded}")`;
  },

  updateFavicon() {
    let link = document.querySelector('link[rel~="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    const activePreset = this.presets.find(p => p.id === this.currentThemeId);
    if (activePreset && activePreset.favicon) {
      link.type = 'image/png';
      link.href = activePreset.favicon;
    } else {
      const bg = this.currentVars['--accent'] || '#1e293b';
      const fg = this.currentVars['--accent-fg'] || '#ffffff';
      const defaultSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${bg}"/><path d="M9 8l7 9 7-9M16 17v7" stroke="${fg}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="22.5" cy="22.5" r="2" fill="${fg}"/></svg>`;
      link.type = 'image/svg+xml';
      link.href = `data:image/svg+xml,${encodeURIComponent(defaultSvg)}`;
    }
  },

  syncControlsUI() {
    const activePreset = this.presets.find(p => p.id === this.currentThemeId);
    const lightBtn = document.getElementById('modeLightBtn');
    const darkBtn = document.getElementById('modeDarkBtn');

    // Atualiza a brand: exibe a imagem temática se houver, ou o texto estilizado Yasuite
    if (activePreset) {
      const brandContainer = document.querySelector('.brand');
      if (brandContainer) {
        if (activePreset.brandImage) {
          const scale = activePreset.brandScale || 1;
          brandContainer.innerHTML = `
            <img src="${activePreset.brandImage}" alt="Yasuite — ${activePreset.name}" class="brand-logo-img" style="--brand-scale: ${scale};" />
          `;
        } else {
          brandContainer.innerHTML = `
            <div id="brandMark" class="brand-mark">${activePreset.brandMark || ''}</div>
            <div class="brand-text">
              <span class="brand-title"><span class="brand-yas">Yas</span><span class="brand-suite">uite</span></span>
              <span id="brandSub" class="brand-sub">${activePreset.brandSub || 'Suíte de Cálculos'}</span>
            </div>
          `;
        }
      }
    }

    if (lightBtn && darkBtn && activePreset) {
      lightBtn.disabled = !activePreset.light;
      darkBtn.disabled = !activePreset.dark;
      lightBtn.classList.toggle('active', this.currentMode === 'light');
      darkBtn.classList.toggle('active', this.currentMode === 'dark');
    }

    document.querySelectorAll('.theme-preset-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.presetId === this.currentThemeId);
    });

    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.pattern === this.currentPattern);
    });

    const opSlider = document.getElementById('patternOpacitySlider');
    const opVal = document.getElementById('patternOpacityVal');
    if (opSlider && opVal) {
      const pct = Math.round(this.currentOpacity * 100);
      opSlider.value = pct;
      opVal.textContent = `${pct}%`;
    }

    const szSlider = document.getElementById('patternSizeSlider');
    const szVal = document.getElementById('patternSizeVal');
    if (szSlider && szVal) {
      szSlider.value = this.currentSize;
      szVal.textContent = `${this.currentSize}px`;
    }

    const spSlider = document.getElementById('patternSpacingSlider');
    const spVal = document.getElementById('patternSpacingVal');
    if (spSlider && spVal) {
      spSlider.value = this.currentSpacing;
      spVal.textContent = `${this.currentSpacing}px`;
    }

    const rotSlider = document.getElementById('patternRotationSlider');
    const rotVal = document.getElementById('patternRotationVal');
    if (rotSlider && rotVal) {
      rotSlider.value = this.currentRotation;
      rotVal.textContent = `${this.currentRotation}°`;
    }
  },

  persist() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
      themeId: this.currentThemeId,
      mode: this.currentMode,
      pattern: this.currentPattern,
      patternOpacity: this.currentOpacity,
      patternSize: this.currentSize,
      patternSpacing: this.currentSpacing,
      patternRotation: this.currentRotation,
      vars: this.currentVars
    }));
  },

  hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return `rgba(30, 41, 59, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  },

  renderPresets() {
    const container = document.getElementById('themePresetsContainer');
    container.innerHTML = '';
    this.presets.forEach(preset => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-preset-btn';
      btn.dataset.presetId = preset.id;
      const previewPalette = preset.light || preset.dark;
      const darkBadge = (preset.light && preset.dark)
        ? `<span class="swatch-dot" title="Versão escura disponível" style="background:${preset.dark['--bg-app']}"></span>`
        : '';
      btn.innerHTML = `
        <span>${preset.name}</span>
        <span class="swatch-row">
          <span class="swatch-dot" style="background:${previewPalette['--bg-app']}"></span>
          <span class="swatch-dot" style="background:${previewPalette['--accent']}"></span>
          ${darkBadge}
        </span>
      `;
      btn.addEventListener('click', () => {
        this.applyPreset(preset, true);
        this.onNotify(`Tema "${preset.name}" aplicado.`);
      });
      container.appendChild(btn);
    });
    this.syncControlsUI();
  },

  renderPatternButtons() {
    const container = document.getElementById('patternSelectorContainer');
    Object.values(PatternLibrary).forEach(pat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pattern-btn';
      btn.dataset.pattern = pat.id;
      btn.innerHTML = `<span style="display:inline-flex; align-items:center; justify-content:center; width:18px; flex-shrink:0;">${pat.icon}</span><span>${pat.name}</span>`;
      btn.addEventListener('click', () => {
        this.currentPattern = pat.id;
        if (pat.id !== 'none' && this.currentOpacity === 0) {
          this.currentOpacity = 0.09;
        }
        this.updateWallpaper();
        this.syncControlsUI();
        this.persist();
      });
      container.appendChild(btn);
    });
  },

  renderColorInputs() {
    const container = document.getElementById('colorVarsContainer');
    this.editableLabels.forEach(item => {
      const row = document.createElement('label');
      row.className = 'color-var-item';
      const val = this.currentVars[item.key] || '#000000';
      row.innerHTML = `
        <span>${item.label}</span>
        <span class="color-var-controls">
          <span class="color-var-hex">${val}</span>
          <input type="color" data-theme-var="${item.key}" value="${val}" />
        </span>
      `;
      const input = row.querySelector('input');
      input.addEventListener('input', (e) => {
        this.apply({ [item.key]: e.target.value }, true);
      });
      container.appendChild(row);
    });
  },

  bindEvents() {
    const drawer = document.getElementById('themeDrawer');
    const backdrop = document.getElementById('globalBackdrop');

    const openDrawer = () => {
      drawer.classList.add('open');
      backdrop.classList.add('visible');
      document.body.classList.remove('mobile-menu-open');
    };

    const closeDrawer = () => {
      drawer.classList.remove('open');
      if (!document.body.classList.contains('mobile-menu-open')) {
        backdrop.classList.remove('visible');
      }
    };

    document.getElementById('openThemeDrawerBtn').addEventListener('click', openDrawer);
    document.getElementById('mobileThemeBtn').addEventListener('click', openDrawer);
    document.getElementById('closeThemeDrawerBtn').addEventListener('click', closeDrawer);

    document.getElementById('modeLightBtn').addEventListener('click', () => this.switchMode('light'));
    document.getElementById('modeDarkBtn').addEventListener('click', () => this.switchMode('dark'));

    backdrop.addEventListener('click', () => {
      closeDrawer();
      document.body.classList.remove('mobile-menu-open');
      backdrop.classList.remove('visible');
    });

    document.getElementById('patternOpacitySlider').addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10);
      this.currentOpacity = pct / 100;
      document.getElementById('patternOpacityVal').textContent = `${pct}%`;
      this.updateWallpaper();
      this.persist();
    });

    document.getElementById('patternSizeSlider').addEventListener('input', (e) => {
      const sz = parseInt(e.target.value, 10);
      this.currentSize = sz;
      document.getElementById('patternSizeVal').textContent = `${sz}px`;
      this.updateWallpaper();
      this.persist();
    });

    const spSlider = document.getElementById('patternSpacingSlider');
    if (spSlider) {
      spSlider.addEventListener('input', (e) => {
        const sp = parseInt(e.target.value, 10);
        this.currentSpacing = sp;
        document.getElementById('patternSpacingVal').textContent = `${sp}px`;
        this.updateWallpaper();
        this.persist();
      });
    }

    const rotSlider = document.getElementById('patternRotationSlider');
    if (rotSlider) {
      rotSlider.addEventListener('input', (e) => {
        const rot = parseInt(e.target.value, 10);
        this.currentRotation = rot;
        document.getElementById('patternRotationVal').textContent = `${rot}°`;
        this.updateWallpaper();
        this.persist();
      });
    }

    document.getElementById('resetThemeBtn').addEventListener('click', () => {
      this.applyPreset(this.presets[0], true, 'light');
      this.onNotify('Tema padrão restaurado.');
    });

    document.getElementById('exportThemeBtn').addEventListener('click', () => {
      const exportObj = {
        id: 'meu-tema-custom',
        name: 'Meu Tema Customizado',
        pattern: this.currentPattern,
        patternOpacity: this.currentOpacity,
        patternSize: this.currentSize,
        patternSpacing: this.currentSpacing,
        patternRotation: this.currentRotation,
        vars: this.currentVars
      };
      this.onCopy(JSON.stringify(exportObj, null, 2), 'Configuração do tema copiada!');
    });
  }
};