/**
 * data.js — Base de datos clínica estructurada e ilustraciones SVG del envase
 * Medicamentos vigentes de preparación colonoscópica de la línea de Endoscopía/Cirugía.
 *
 * NOTA DE DISEÑO Y ACCESIBILIDAD:
 * - No se incluyen logotipos oficiales ni marcas registradas en textos ni en SVG.
 * - Cada ilustración SVG incluye role="img", aria-label, <title> y <desc> con
 *   descripción detallada de forma, colores y textos de la caja para personas ciegas,
 *   con baja visión o acompañantes.
 */

(function (global) {
  'use strict';

  /**
   * Genera ilustraciones vectoriales fieles a la composición visual de cada envase
   * (sin logotipos de laboratorio), utilizando IDs únicos por contexto ('card' o 'detail').
   */
  const PACKAGING_SVGS = {
    /**
     * BAREX: Bidón plástico traslúcido de 4 litros (280 g) con etiqueta blanca y banda azul superior
     * acompañado por la referencia compacta de la caja vertical de Barex 70.
     */
    barex(ctx) {
      const tId = `svg-title-barex-${ctx}`;
      const dId = `svg-desc-barex-${ctx}`;
      const gJug = `grad-barex-jug-${ctx}`;
      const aria = 'Ilustración del envase de BAREX: bidón plástico blanco traslúcido de 4 litros con asa integrada arriba a la derecha, tapa blanca con precinto vertical azul arriba a la izquierda y etiqueta frontal blanca con franja azul horizontal superior que dice BAREX SABORIZADO, acompañado a la derecha por la caja vertical blanca con tapa y franja superior azul de BAREX 70.';

      return `
        <svg viewBox="0 0 260 190" role="img" aria-label="${aria}" aria-labelledby="${tId} ${dId}" focusable="false">
          <title id="${tId}">Envase de BAREX — Bidón de 4 litros y presentación Barex 70</title>
          <desc id="${dId}">${aria}</desc>
          <defs>
            <linearGradient id="${gJug}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#DCE4EE"/>
              <stop offset="22%" stop-color="#F6F9FC"/>
              <stop offset="82%" stop-color="#EDF2F7"/>
              <stop offset="100%" stop-color="#CBD6E4"/>
            </linearGradient>
          </defs>

          <!-- Sombra de apoyo -->
          <ellipse cx="105" cy="176" rx="68" ry="8" fill="#0A2540" opacity="0.11"/>
          <ellipse cx="204" cy="176" rx="34" ry="6" fill="#0A2540" opacity="0.10"/>

          <!-- Cuello y tapa roscada del bidón -->
          <rect x="65" y="16" width="24" height="14" rx="2" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
          <rect x="62" y="10" width="30" height="10" rx="2.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
          <!-- Precinto vertical azul de seguridad -->
          <rect x="74" y="10" width="6" height="22" rx="1" fill="#1E88D8"/>

          <!-- Cuerpo principal del bidón 4 L -->
          <path d="M56 36 C56 28 65 26 77 26 L138 26 C152 26 160 34 160 48 L160 164 C160 171 154 175 147 175 L59 175 C52 175 46 171 46 164 L46 50 C46 42 50 38 56 36 Z"
                fill="url(#${gJug})" stroke="#B8C7D9" stroke-width="1.4"/>

          <!-- Asa integrada arriba a la derecha -->
          <path d="M126 36 L146 36 C151 36 153 39 153 44 L153 72 C153 77 150 79 146 79 L136 79 C132 79 130 76 130 72 L130 48 C130 42 128 39 126 36 Z"
                fill="#E6EEF6" stroke="#B8C7D9" stroke-width="1.2"/>
          <rect x="135" y="42" width="12" height="31" rx="5" fill="#F4F7FA" stroke="#B8C7D9" stroke-width="1"/>

          <!-- Etiqueta frontal blanca -->
          <rect x="55" y="54" width="96" height="108" rx="3" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
          <!-- Franja azul superior característica -->
          <rect x="55" y="54" width="96" height="26" rx="2" fill="#1E88D8"/>
          <!-- Separador blanco y línea horizontal azul -->
          <rect x="55" y="83" width="96" height="2.2" fill="#1E88D8"/>

          <!-- Tipografía genérica en etiqueta del bidón -->
          <text x="61" y="68" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.4">BAREX</text>
          <text x="61" y="77" fill="#E0F2FE" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="700" letter-spacing="0.5">SABORIZADO</text>

          <text x="61" y="96" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.8" font-weight="700">Polietilenglicol 3350</text>
          <text x="61" y="105" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="600">Electrolitos</text>

          <!-- Bloques de texto técnico simulado -->
          <rect x="61" y="114" width="76" height="2.6" rx="1" fill="#93C5FD"/>
          <rect x="61" y="120" width="64" height="2.6" rx="1" fill="#BFDBFE"/>
          <rect x="61" y="126" width="72" height="2.6" rx="1" fill="#BFDBFE"/>
          <rect x="61" y="132" width="52" height="2.6" rx="1" fill="#BFDBFE"/>

          <text x="61" y="147" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="700">Polvo para 4 Litros</text>
          <text x="61" y="156" fill="#486581" font-family="Inter, Arial, sans-serif" font-size="5.3">Contenido: 280 g</text>

          <!-- Caja compacta de referencia BAREX 70 a la derecha -->
          <!-- Tapa superior azul -->
          <polygon points="174,80 185,73 236,73 226,80" fill="#1A79C7"/>
          <!-- Lateral izquierdo blanco -->
          <polygon points="174,80 185,73 185,165 174,173" fill="#E6EEF6" stroke="#CBD5E1" stroke-width="0.9"/>
          <!-- Cara frontal blanca -->
          <rect x="185" y="73" width="51" height="100" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
          <!-- Banda superior azul y línea -->
          <rect x="185" y="73" width="51" height="22" fill="#1E88D8"/>
          <rect x="185" y="98" width="51" height="1.8" fill="#1E88D8"/>
          <text x="189" y="84" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="7.2" font-weight="700">BAREX 70</text>
          <text x="189" y="92" fill="#E0F2FE" font-family="Inter, Arial, sans-serif" font-size="4.6" font-weight="700">SABORIZADO</text>
          <text x="189" y="109" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="4.8" font-weight="700">PEG 3350</text>
          <text x="189" y="117" fill="#486581" font-family="Inter, Arial, sans-serif" font-size="4.4">Polvo oral</text>
          <rect x="189" y="125" width="36" height="2" rx="1" fill="#BFDBFE"/>
          <rect x="189" y="130" width="28" height="2" rx="1" fill="#BFDBFE"/>
          <text x="189" y="164" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="5" font-weight="700">Pote x 70 g</text>
        </svg>
      `;
    },

    /**
     * BAREX KIT: Caja horizontal profunda con cara superior azul sólida,
     * lateral izquierdo blanco, frente blanco con franja azul horizontal y línea azul.
     */
    'barex-kit'(ctx) {
      const tId = `svg-title-barex-kit-${ctx}`;
      const dId = `svg-desc-barex-kit-${ctx}`;
      const aria = 'Ilustración de la caja de BAREX KIT: caja rectangular horizontal de cartón con tapa superior azul sólida, lateral izquierdo blanco y cara frontal blanca con una franja azul horizontal en la parte superior que dice BAREX KIT en letras blancas, seguida de una línea azul delgada y el texto Polietilenglicol 3350 + Bisacodilo en azul.';

      return `
        <svg viewBox="0 0 260 190" role="img" aria-label="${aria}" aria-labelledby="${tId} ${dId}" focusable="false">
          <title id="${tId}">Caja de BAREX KIT — 2 frascos + 4 comprimidos</title>
          <desc id="${dId}">${aria}</desc>

          <!-- Sombra -->
          <ellipse cx="132" cy="171" rx="96" ry="9" fill="#0A2540" opacity="0.12"/>

          <!-- Tapa superior azul sólida -->
          <polygon points="34,42 62,24 226,24 198,42" fill="#1A79C7" stroke="#1668AC" stroke-width="0.8"/>

          <!-- Panel lateral izquierdo blanco -->
          <polygon points="34,42 62,24 62,147 34,166" fill="#E8EFF6" stroke="#C5D3E2" stroke-width="1"/>
          <!-- Líneas de fórmula en lateral -->
          <line x1="40" y1="62" x2="55" y2="52" stroke="#93C5FD" stroke-width="2"/>
          <line x1="40" y1="71" x2="55" y2="61" stroke="#BFDBFE" stroke-width="1.8"/>
          <line x1="40" y1="80" x2="52" y2="72" stroke="#BFDBFE" stroke-width="1.8"/>
          <line x1="40" y1="95" x2="55" y2="85" stroke="#93C5FD" stroke-width="2"/>
          <line x1="40" y1="104" x2="53" y2="96" stroke="#BFDBFE" stroke-width="1.8"/>

          <!-- Cara frontal blanca -->
          <rect x="62" y="42" width="164" height="124" fill="#FFFFFF" stroke="#C5D3E2" stroke-width="1.2"/>

          <!-- Franja azul superior (~20%) -->
          <rect x="62" y="42" width="164" height="27" fill="#1E88D8"/>
          <!-- Separador blanco y línea horizontal azul -->
          <rect x="62" y="72.5" width="164" height="2.4" fill="#1E88D8"/>

          <!-- Título en banda azul -->
          <text x="72" y="60.5" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="0.5">BAREX KIT</text>

          <!-- Información farmacéutica azul -->
          <text x="72" y="89" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="8.6" font-weight="700">Polietilenglicol 3350 +</text>
          <text x="72" y="100" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="8.6" font-weight="700">Electrolitos · Bisacodilo</text>

          <text x="72" y="114" fill="#334E68" font-family="Inter, Arial, sans-serif" font-size="6.3" font-style="italic">Kit para preparación intestinal</text>
          <text x="72" y="123" fill="#334E68" font-family="Inter, Arial, sans-serif" font-size="6.3" font-style="italic">previa a estudios endoscópicos</text>

          <!-- Indicador visual minimalista de contenido (2 frascos + 4 comp.) -->
          <rect x="72" y="133" width="144" height="18" rx="3" fill="#F0F7FD" stroke="#CBE3F8" stroke-width="0.9"/>
          <text x="78" y="144.5" fill="#003366" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="700">2 frascos x 70 g (2 L) + 4 comprimidos</text>

          <text x="72" y="160" fill="#627D98" font-family="Inter, Arial, sans-serif" font-size="5.6">Polvo para solución oral · Comprimidos</text>
        </svg>
      `;
    },

    /**
     * BAREX PLUS: Caja vertical blanca con tapa gris claro, franja superior azul con
     * "BAREX" en blanco y "PLUS" en rojo vivo, acompañada del vaso medidor traslúcido de 480 ml.
     */
    'barex-plus'(ctx) {
      const tId = `svg-title-barex-plus-${ctx}`;
      const dId = `svg-desc-barex-plus-${ctx}`;
      const gCup = `grad-barex-plus-cup-${ctx}`;
      const aria = 'Ilustración del envase de BAREX PLUS: caja vertical blanca con tapa superior gris muy claro y franja azul horizontal arriba donde dice BAREX en blanco y PLUS en rojo vivo, seguida de una línea azul delgada y la composición en azul. A la derecha se muestra el vaso medidor plástico traslúcido con marca horizontal negra de 480 ml.';

      return `
        <svg viewBox="0 0 260 190" role="img" aria-label="${aria}" aria-labelledby="${tId} ${dId}" focusable="false">
          <title id="${tId}">Caja de BAREX PLUS y vaso medidor de 480 ml</title>
          <desc id="${dId}">${aria}</desc>
          <defs>
            <linearGradient id="${gCup}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#D8E3EE" stop-opacity="0.88"/>
              <stop offset="35%" stop-color="#FFFFFF" stop-opacity="0.94"/>
              <stop offset="78%" stop-color="#E7EFF7" stop-opacity="0.86"/>
              <stop offset="100%" stop-color="#C2D2E3" stop-opacity="0.90"/>
            </linearGradient>
          </defs>

          <!-- Sombras -->
          <ellipse cx="105" cy="175" rx="64" ry="7.5" fill="#0A2540" opacity="0.11"/>
          <ellipse cx="204" cy="175" rx="28" ry="6" fill="#0A2540" opacity="0.10"/>

          <!-- Caja vertical BAREX PLUS -->
          <!-- Tapa superior gris muy claro -->
          <polygon points="48,26 68,16 164,16 144,26" fill="#EAEEF4" stroke="#CBD5E1" stroke-width="1"/>
          <!-- Panel lateral izquierdo blanco -->
          <polygon points="48,26 68,16 68,161 48,173" fill="#E8EFF6" stroke="#C5D3E2" stroke-width="1"/>
          <line x1="53" y1="44" x2="63" y2="38" stroke="#93C5FD" stroke-width="1.8"/>
          <line x1="53" y1="53" x2="63" y2="47" stroke="#BFDBFE" stroke-width="1.5"/>
          <line x1="53" y1="62" x2="63" y2="56" stroke="#BFDBFE" stroke-width="1.5"/>

          <!-- Cara frontal blanca -->
          <rect x="68" y="26" width="96" height="147" fill="#FFFFFF" stroke="#C5D3E2" stroke-width="1.2"/>

          <!-- Banda superior azul (~14%) -->
          <rect x="68" y="26" width="96" height="22" fill="#1E88D8"/>
          <!-- Separador blanco y línea azul -->
          <rect x="68" y="51" width="96" height="2" fill="#1E88D8"/>

          <!-- BAREX blanco + PLUS rojo con fondo blanco para alto contraste -->
          <text x="73" y="41.2" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="0.3">BAREX</text>
          <rect x="117" y="30" width="41" height="14" rx="2.5" fill="#FFFFFF"/>
          <text x="137.5" y="40.5" text-anchor="middle" fill="#B91C1C" font-family="Inter, Arial, sans-serif" font-size="10.2" font-weight="700" letter-spacing="0.4">PLUS</text>

          <!-- Lista de composición en azul -->
          <text x="74" y="64" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.1" font-weight="700">Polietilenglicol 3350 140 g</text>
          <text x="74" y="73" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="5.7">Ácido ascórbico 7,54 g</text>
          <text x="74" y="81" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="5.7">Ascorbato de sodio 48,11 g</text>
          <text x="74" y="89" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="5.7">Sulfato y Cloruros</text>

          <text x="74" y="103" fill="#334E68" font-family="Inter, Arial, sans-serif" font-size="6.1" font-style="italic" font-weight="600">Polvo para Solución Oral</text>

          <!-- Bloques de texto de sobres -->
          <rect x="74" y="112" width="82" height="2.4" rx="1" fill="#BFDBFE"/>
          <rect x="74" y="118" width="70" height="2.4" rx="1" fill="#BFDBFE"/>
          <rect x="74" y="124" width="78" height="2.4" rx="1" fill="#BFDBFE"/>

          <rect x="74" y="134" width="84" height="17" rx="3" fill="#F0F7FD" stroke="#CBE3F8" stroke-width="0.8"/>
          <text x="78" y="144.8" fill="#003366" font-family="Inter, Arial, sans-serif" font-size="5.6" font-weight="700">3 sobres (Dosis 1 + 2A + 2B)</text>

          <text x="74" y="165" fill="#627D98" font-family="Inter, Arial, sans-serif" font-size="5.1">Incluye vaso medidor 480 ml</text>

          <!-- Vaso medidor plástico traslúcido de 480 ml -->
          <polygon points="180,82 228,82 220,171 188,171" fill="url(#${gCup})" stroke="#94A3B8" stroke-width="1.2"/>
          <!-- Borde elíptico superior del vaso -->
          <ellipse cx="204" cy="82" rx="24" ry="4.5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.1"/>
          <!-- Base elíptica -->
          <ellipse cx="204" cy="171" rx="16" ry="3.2" fill="#DCE5F0" stroke="#94A3B8" stroke-width="1"/>
          <!-- Marca negra de llenado 480 ml -->
          <line x1="183" y1="98" x2="225" y2="98" stroke="#0A2540" stroke-width="1.8" stroke-dasharray="1 0"/>
          <text x="204" y="109" text-anchor="middle" fill="#0A2540" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="700">480 ml</text>
          <text x="204" y="117" text-anchor="middle" fill="#486581" font-family="Inter, Arial, sans-serif" font-size="4.6">Llenar hasta aquí</text>
        </svg>
      `;
    },

    /**
     * FOSFO-DOM: Caja vertical alta y angosta de 45 ml, tapa gris muy claro,
     * cara frontal blanca con franja azul horizontal superior y texto azul.
     */
    'fosfo-dom'(ctx) {
      const tId = `svg-title-fosfo-dom-${ctx}`;
      const dId = `svg-desc-fosfo-dom-${ctx}`;
      const aria = 'Ilustración de la caja de FOSFO-DOM: caja vertical alta y angosta de cartón blanco con tapa superior gris claro, lateral izquierdo blanco y cara frontal blanca con franja azul horizontal arriba que dice FOSFO-DOM en blanco, seguida de una línea azul delgada y el texto Fosfato Monosódico, Fosfato Disódico, Solución oral, Contenido 45 ml en azul.';

      return `
        <svg viewBox="0 0 260 190" role="img" aria-label="${aria}" aria-labelledby="${tId} ${dId}" focusable="false">
          <title id="${tId}">Caja de FOSFO-DOM — Frasco de 45 ml</title>
          <desc id="${dId}">${aria}</desc>

          <!-- Sombra -->
          <ellipse cx="130" cy="175" rx="64" ry="7.5" fill="#0A2540" opacity="0.12"/>

          <!-- Caja vertical angosta centrada -->
          <!-- Tapa superior gris claro -->
          <polygon points="78,24 98,14 176,14 156,24" fill="#EAEEF4" stroke="#CBD5E1" stroke-width="1"/>
          <!-- Lateral izquierdo blanco -->
          <polygon points="78,24 98,14 98,162 78,173" fill="#E8EFF6" stroke="#C5D3E2" stroke-width="1"/>
          <line x1="83" y1="45" x2="93" y2="39" stroke="#93C5FD" stroke-width="1.8"/>
          <line x1="83" y1="54" x2="93" y2="48" stroke="#BFDBFE" stroke-width="1.6"/>
          <line x1="83" y1="63" x2="93" y2="57" stroke="#BFDBFE" stroke-width="1.6"/>
          <line x1="83" y1="78" x2="93" y2="72" stroke="#93C5FD" stroke-width="1.8"/>

          <!-- Cara frontal blanca -->
          <rect x="98" y="24" width="78" height="149" fill="#FFFFFF" stroke="#C5D3E2" stroke-width="1.2"/>

          <!-- Banda azul superior (~15%) -->
          <rect x="98" y="24" width="78" height="23" fill="#1E88D8"/>
          <!-- Separador blanco y línea horizontal azul -->
          <rect x="98" y="50" width="78" height="2.2" fill="#1E88D8"/>

          <!-- Texto FOSFO-DOM en blanco -->
          <text x="103" y="39.5" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="10.2" font-weight="700" letter-spacing="0.2">FOSFO-DOM</text>

          <!-- Principio activo en azul -->
          <text x="104" y="66" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.8" font-weight="700">Fosfato Monosódico</text>
          <text x="104" y="75.5" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.8" font-weight="700">Fosfato Disódico</text>

          <text x="104" y="90" fill="#334E68" font-family="Inter, Arial, sans-serif" font-size="6.5" font-weight="600">Solución oral</text>

          <!-- Líneas minimalistas -->
          <rect x="104" y="102" width="60" height="2.4" rx="1" fill="#E2E8F0"/>
          <rect x="104" y="108" width="48" height="2.4" rx="1" fill="#E2E8F0"/>

          <!-- Contenido destacado -->
          <rect x="104" y="122" width="66" height="19" rx="3" fill="#F0F7FD" stroke="#CBE3F8" stroke-width="0.9"/>
          <text x="137" y="134" text-anchor="middle" fill="#003366" font-family="Inter, Arial, sans-serif" font-size="7" font-weight="700">Contenido: 45 ml</text>

          <text x="104" y="159" fill="#627D98" font-family="Inter, Arial, sans-serif" font-size="5.2">Frasco solución oral</text>
          <text x="104" y="166.5" fill="#627D98" font-family="Inter, Arial, sans-serif" font-size="5">Diluir antes de beber</text>
        </svg>
      `;
    },

    /**
     * NOVOPREP: Caja horizontal plana con lomo lateral izquierdo AZUL sólido (rasgo distintivo),
     * tapa superior blanca, frente blanco con franja azul horizontal superior y texto azul.
     */
    novoprep(ctx) {
      const tId = `svg-title-novoprep-${ctx}`;
      const dId = `svg-desc-novoprep-${ctx}`;
      const aria = 'Ilustración de la caja de NOVOPREP: caja rectangular horizontal delgada de cartón blanco que se distingue por tener el lomo lateral izquierdo completamente azul. En la cara frontal blanca tiene una franja azul horizontal arriba que dice NOVOPREP en blanco, seguida de una línea azul delgada y los principios activos Picosulfato de sodio, Carbonato de magnesio y Ácido cítrico anhidro, Contenido 2 sobres.';

      return `
        <svg viewBox="0 0 260 190" role="img" aria-label="${aria}" aria-labelledby="${tId} ${dId}" focusable="false">
          <title id="${tId}">Caja de NOVOPREP — 2 sobres de polvo para reconstituir</title>
          <desc id="${dId}">${aria}</desc>

          <!-- Sombra -->
          <ellipse cx="132" cy="168" rx="96" ry="8.5" fill="#0A2540" opacity="0.12"/>

          <!-- Solapa superior blanca / gris muy suave -->
          <polygon points="44,44 62,32 224,32 206,44" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>

          <!-- Lomo lateral izquierdo AZUL SÓLIDO (rasgo distintivo real de Novoprep) -->
          <polygon points="44,44 62,32 62,150 44,162" fill="#1E88D8" stroke="#1668AC" stroke-width="0.9"/>
          <text x="54" y="114" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="700" letter-spacing="0.8" transform="rotate(-90 54 114)">NOVOPREP</text>

          <!-- Cara frontal blanca -->
          <rect x="62" y="44" width="162" height="118" fill="#FFFFFF" stroke="#C5D3E2" stroke-width="1.2"/>

          <!-- Franja azul horizontal superior -->
          <rect x="62" y="44" width="162" height="24" fill="#1E88D8"/>
          <!-- Separador blanco y línea horizontal azul -->
          <rect x="62" y="71" width="162" height="2.2" fill="#1E88D8"/>

          <!-- Título en banda azul -->
          <text x="72" y="60.5" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="0.5">NOVOPREP</text>

          <!-- Fórmula en azul -->
          <text x="72" y="86" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="7.2" font-weight="700">Carbonato de magnesio 7,3 g</text>
          <text x="72" y="96" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="7.2" font-weight="700">Ácido cítrico anhidro 12,0 g</text>
          <text x="72" y="106" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="7.2" font-weight="700">Picosulfato de sodio 0,01 g</text>

          <text x="72" y="120" fill="#334E68" font-family="Inter, Arial, sans-serif" font-size="6.5" font-weight="600">Polvo para reconstituir · Vía oral</text>

          <rect x="72" y="129" width="142" height="18" rx="3" fill="#F0F7FD" stroke="#CBE3F8" stroke-width="0.9"/>
          <text x="78" y="140.5" fill="#003366" font-family="Inter, Arial, sans-serif" font-size="6.6" font-weight="700">Contenido: 2 Sobres (22,4 g c/u)</text>

          <text x="72" y="156" fill="#627D98" font-family="Inter, Arial, sans-serif" font-size="5.3">Disolver cada sobre en agua potable</text>
        </svg>
      `;
    },

    /**
     * SULFODOM: Caja profunda levemente horizontal blanca con tapa gris claro,
     * franja azul horizontal superior y texto azul, acompañada del vaso medidor de 480 ml.
     */
    sulfodom(ctx) {
      const tId = `svg-title-sulfodom-${ctx}`;
      const dId = `svg-desc-sulfodom-${ctx}`;
      const gCup = `grad-sulfodom-cup-${ctx}`;
      const aria = 'Ilustración del envase de SULFODOM: caja blanca profunda de formato casi cuadrado con tapa superior gris claro, lateral izquierdo blanco y cara frontal blanca con franja azul horizontal arriba que dice SULFODOM en blanco, seguida de una línea azul delgada y la composición de Sulfato de Sodio, Potasio y Magnesio para 2 frascos de 177 ml. A la derecha se muestra el vaso medidor traslúcido con marca horizontal de 480 ml.';

      return `
        <svg viewBox="0 0 260 190" role="img" aria-label="${aria}" aria-labelledby="${tId} ${dId}" focusable="false">
          <title id="${tId}">Caja de SULFODOM (2 frascos de 177 ml) y vaso medidor de 480 ml</title>
          <desc id="${dId}">${aria}</desc>
          <defs>
            <linearGradient id="${gCup}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#D8E3EE" stop-opacity="0.88"/>
              <stop offset="35%" stop-color="#FFFFFF" stop-opacity="0.94"/>
              <stop offset="78%" stop-color="#E7EFF7" stop-opacity="0.86"/>
              <stop offset="100%" stop-color="#C2D2E3" stop-opacity="0.90"/>
            </linearGradient>
          </defs>

          <!-- Sombras -->
          <ellipse cx="104" cy="174" rx="72" ry="8" fill="#0A2540" opacity="0.11"/>
          <ellipse cx="212" cy="174" rx="26" ry="5.8" fill="#0A2540" opacity="0.10"/>

          <!-- Tapa superior gris claro -->
          <polygon points="32,48 56,33 176,33 152,48" fill="#EAEEF4" stroke="#CBD5E1" stroke-width="1"/>
          <!-- Lateral izquierdo blanco -->
          <polygon points="32,48 56,33 56,158 32,172" fill="#E8EFF6" stroke="#C5D3E2" stroke-width="1"/>
          <line x1="37" y1="67" x2="50" y2="59" stroke="#93C5FD" stroke-width="1.8"/>
          <line x1="37" y1="76" x2="50" y2="68" stroke="#BFDBFE" stroke-width="1.6"/>
          <line x1="37" y1="85" x2="50" y2="77" stroke="#BFDBFE" stroke-width="1.6"/>

          <!-- Cara frontal blanca -->
          <rect x="56" y="48" width="120" height="124" fill="#FFFFFF" stroke="#C5D3E2" stroke-width="1.2"/>

          <!-- Banda azul superior -->
          <rect x="56" y="48" width="120" height="24" fill="#1E88D8"/>
          <!-- Separador blanco y línea horizontal azul -->
          <rect x="56" y="75" width="120" height="2.2" fill="#1E88D8"/>

          <!-- Título SULFODOM -->
          <text x="64" y="64.5" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="12.5" font-weight="700" letter-spacing="0.4">SULFODOM</text>

          <!-- Composición en azul -->
          <text x="64" y="90" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.7" font-weight="700">Sulfato de Sodio 17,5 g</text>
          <text x="64" y="99.5" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.7" font-weight="700">Sulfato de Potasio 3,13 g</text>
          <text x="64" y="109" fill="#1565B5" font-family="Inter, Arial, sans-serif" font-size="6.7" font-weight="700">Sulfato de Magnesio 1,6 g</text>

          <text x="64" y="123" fill="#334E68" font-family="Inter, Arial, sans-serif" font-size="6.1" font-weight="600">Solución para administración oral</text>

          <rect x="64" y="132" width="104" height="19" rx="3" fill="#F0F7FD" stroke="#CBE3F8" stroke-width="0.9"/>
          <text x="69" y="144" fill="#003366" font-family="Inter, Arial, sans-serif" font-size="6.1" font-weight="700">2 Frascos x 177 ml + vaso</text>

          <text x="64" y="164" fill="#627D98" font-family="Inter, Arial, sans-serif" font-size="5.2">Diluir cada frasco hasta 480 ml</text>

          <!-- Vaso medidor plástico traslúcido 480 ml -->
          <polygon points="189,84 235,84 227,171 197,171" fill="url(#${gCup})" stroke="#94A3B8" stroke-width="1.2"/>
          <ellipse cx="212" cy="84" rx="23" ry="4.2" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.1"/>
          <ellipse cx="212" cy="171" rx="15" ry="3" fill="#DCE5F0" stroke="#94A3B8" stroke-width="1"/>
          <line x1="192" y1="100" x2="232" y2="100" stroke="#0A2540" stroke-width="1.8"/>
          <text x="212" y="111" text-anchor="middle" fill="#0A2540" font-family="Inter, Arial, sans-serif" font-size="6.2" font-weight="700">480 ml</text>
          <text x="212" y="119" text-anchor="middle" fill="#486581" font-family="Inter, Arial, sans-serif" font-size="4.5">Llenar hasta aquí</text>
        </svg>
      `;
    }
  };

  /**
   * Dieta base común compartida (personalizable por producto)
   */
  const BASE_DIET = {
    allowed: [
      'Agua potable o mineral sin gas, té claro, café sin leche, mate cocido.',
      'Caldos caseros o instantáneos bien colados y desgrasados (sin verduras ni fideos al pasar a líquidos claros).',
      'Jugos de frutas colados sin pulpa (manzana, uva blanca o limonada) y bebidas isotónicas transparentes o amarillas/verdes.',
      'Gelatina de sabor claro (limón, manzana, durazno o ananá).',
      'Comidas livianas permitidas antes del ayuno de sólidos: pollo o pescado sin piel, carne magra a la plancha, arroz blanco, fideos blancos sin salsa, pan blanco tostado o galletitas de agua.'
    ],
    forbidden: [
      'Frutas y verduras (crudas o cocidas), cáscaras, legumbres, frutos secos y semillas.',
      'Cereales integrales, salvado, avena, pan integral y alimentos con fibra.',
      'Leche, yogur, quesos, cremas (lácteas o vegetales) y manteca.',
      'Cualquier líquido o gelatina de color ROJO, VIOLETA o AZUL (pueden confundirse con sangre durante el estudio).',
      'Bebidas alcohólicas, gaseosas oscuras o con pulpa y frituras.'
    ]
  };

  /**
   * Preguntas frecuentes clínicas accesibles (acordeón con aria-expanded)
   */
  const COMMON_FAQS = [
    {
      id: 'limpieza-ok',
      question: '¿Cómo sé si mi intestino quedó bien limpio para el estudio?',
      answer: 'Al finalizar las tomas, las deposiciones deben ser completamente líquidas, sin restos sólidos y de color amarillo claro o transparente (similar al té muy claro o la orina). Si aún salen restos oscuros o sólidos, comunicate con tu centro de endoscopía.'
    },
    {
      id: 'nauseas',
      question: '¿Qué hago si siento náuseas, distensión o ganas de vomitar?',
      answer: 'Hacé una pausa de 20 a 30 minutos y luego retomá más despacio. Beber la solución bien fría (nunca congelada) y con sorbete suele mejorar mucho la tolerancia. Si los vómitos persisten y no podés completar la preparación, avisá a tu médico.'
    },
    {
      id: 'dia-estudio',
      question: '¿Qué debo recordar el día de la colonoscopía?',
      answer: 'Concurrí acompañado por un adulto mayor de 18 años (por la sedación no podrás conducir ni manejar maquinaria durante 12 horas). Traé orden médica, estudios previos, uñas sin esmalte y ropa cómoda. Si tomás anticoagulantes, antiagregantes, hierro o medicación para la diabetes, seguí el plan indicado por escrito por tu médico.'
    }
  ];

  /**
   * Catálogo completo de los 6 medicamentos de preparación colonoscópica vigentes
   * en la línea Endoscopía/Cirugía de referencia.
   */
  const MEDICATIONS = [
    {
      id: 'barex-kit',
      name: 'BAREX KIT',
      presentation: 'Kit · 2 frascos de polvo (2 L) + 4 comprimidos',
      activeIngredient: 'Polietilenglicol 3350 + Electrolitos + Bisacodilo 5 mg',
      boxCaption: 'Caja horizontal blanca con tapa y franja superior azul',
      shortMeta: 'Volumen reducido (2 litros) combinado con 4 comprimidos',
      summary: 'Combina 4 comprimidos de bisacodilo con 2 frascos de polvo de polietilenglicol (para reconstituir 2 litros en total), reduciendo a la mitad el volumen de solución respecto de la preparación clásica de 4 litros.',
      facts: [
        { label: 'Contenido del kit', value: '2 frascos (2 L) + 4 comp.' },
        { label: 'Ritmo de toma', value: '1 vaso cada 15 minutos' },
        { label: 'Ayuno total previo', value: '3 horas antes' }
      ],
      prepTip: {
        title: 'Cómo preparar los 2 frascos del BAREX KIT',
        text: 'Agregá agua potable en cada uno de los 2 frascos de 70 g hasta completar 1 litro por frasco (2 litros en total). Agitá bien hasta disolver todo el polvo y guardá ambos frascos en la heladera. No agregues saborizantes ni azúcar. Los 4 comprimidos de bisacodilo se tragan enteros con agua: NO los mastiques ni los tritures, y evitá antiácidos o leche desde 1 hora antes.'
      },
      diet: {
        note: 'El día previo evitá frutas, verduras y lácteos. Tomá abundantes líquidos claros no gasificados (agua mineral, bebida isotónica de pomelo o manzana, caldos colados, jugos colados, mate o té).',
        allowed: BASE_DIET.allowed,
        forbidden: BASE_DIET.forbidden
      },
      shifts: {
        manana: {
          label: 'Turno Mañana',
          description: 'Esquema estándar para estudios por la mañana',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'bk-m-1',
                  time: 'Por la mañana',
                  title: 'Preparar los 2 frascos de BAREX y refrigerar',
                  desc: 'Reconstituí los 2 frascos contenidos en el kit (1 litro cada uno = 2 litros totales) con agua potable y llevalos a la heladera.'
                },
                {
                  id: 'bk-m-2',
                  time: '12:00 hs',
                  title: 'Almuerzo liviano (última comida sólida)',
                  desc: 'Carnes rojas o blancas magras solas y gelatina de frutas clara (no roja ni violeta). Esta es la última comida sólida antes del examen.'
                },
                {
                  id: 'bk-m-3',
                  time: '14:00 hs',
                  title: 'Tomar los 4 comprimidos de Bisacodilo',
                  desc: 'Tragá los 4 comprimidos enteros con un vaso de agua. NO los mastiques ni los chupes. No tomes antiácidos ni lácteos al menos 1 hora antes.',
                  hydration: 'Hidratación: Después de los comprimidos, tomá abundantes líquidos claros no gasificados a voluntad.',
                  critical: true
                },
                {
                  id: 'bk-m-4',
                  time: '19:00 hs',
                  title: 'Beber los 2 litros de BAREX bien fríos',
                  desc: 'Comenzá a tomar 1 vaso grande (aprox. 200 a 250 ml) cada 15 minutos hasta completar los 2 litros reconstituidos (8 a 10 vasos). Se tolera mejor bebiendo el vaso completo rápidamente y bien frío.',
                  hydration: 'Hidratación: Continuá bebiendo líquidos claros para evitar deshidratación y asegurar limpieza completa.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'bk-m-5',
                  time: '3 horas antes',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Durante las 3 horas previas al examen no debés ingerir ningún líquido ni sólido por boca.',
                  fasting: true
                }
              ]
            }
          ]
        },
        tarde: {
          label: 'Turno Tarde',
          description: 'Esquema estándar para estudios por la tarde',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'bk-t-1',
                  time: 'Por la mañana',
                  title: 'Preparar los 2 frascos de BAREX y enfriar',
                  desc: 'Reconstituí los 2 frascos del kit (1 litro cada uno = 2 litros totales) con agua potable y colocalos en la heladera.'
                },
                {
                  id: 'bk-t-2',
                  time: '12:00 hs',
                  title: 'Almuerzo liviano',
                  desc: 'Carnes rojas o blancas magras solas y gelatina de frutas clara.'
                },
                {
                  id: 'bk-t-3',
                  time: '20:00 hs',
                  title: 'Cena liviana (última comida sólida)',
                  desc: 'Caldo claro con arroz o fideos blancos y gelatina de frutas clara. Esta es la última comida sólida antes del estudio.'
                },
                {
                  id: 'bk-t-4',
                  time: '21:00 hs',
                  title: 'Tomar los 4 comprimidos de Bisacodilo',
                  desc: 'Tragá los 4 comprimidos juntos con un vaso de agua sin masticarlos. No tomes antiácidos ni lácteos 1 hora antes.',
                  hydration: 'Hidratación: Podés beber la cantidad de líquidos claros no gasificados que desees.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'bk-t-5',
                  time: '07:00 hs',
                  title: 'Desayuno de líquidos claros',
                  desc: 'Té claro o líquidos claros no gasificados (sin leche ni sólidos).'
                },
                {
                  id: 'bk-t-6',
                  time: '08:00 hs',
                  title: 'Beber los 2 litros de BAREX bien fríos',
                  desc: 'Tomá 1 vaso grande (aprox. 200 a 250 ml) cada 15 minutos hasta completar los 2 litros de solución reconstituida. La tolerancia mejora bebiendo cada vaso completo y frío.',
                  hydration: 'Hidratación: Podés continuar con líquidos claros hasta 3 horas antes del turno.',
                  critical: true
                },
                {
                  id: 'bk-t-7',
                  time: '3 horas antes',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Durante las 3 horas previas al estudio no ingieras nada por boca.',
                  fasting: true
                }
              ]
            }
          ]
        }
      },
      warnings: [
        'NO mastiques ni partas los comprimidos de bisacodilo, y no tomes antiácidos ni leche durante la hora previa para evitar irritación gástrica.',
        'Durante la preparación colónica se pierden grandes cantidades de líquido: beber abundantes líquidos claros previene la deshidratación.',
        'Si padecés diabetes, insuficiencia renal, insuficiencia cardíaca, estás embarazada o creés estarlo, consultá previamente con tu médico.',
        'Contraindicado ante obstrucción intestinal, perforación digestiva, íleo o colitis tóxica.'
      ]
    },

    {
      id: 'barex-plus',
      name: 'BAREX PLUS',
      presentation: 'Polvo para solución oral · 3 sobres + vaso 480 ml',
      activeIngredient: 'Polietilenglicol 3350 + Ascorbato de Sodio + Ác. Ascórbico',
      boxCaption: 'Caja vertical blanca con banda azul, palabra PLUS en rojo y vaso de 480 ml',
      shortMeta: 'Preparación de ultrabajo volumen (1 litro total en 2 dosis)',
      summary: 'Preparación intestinal de ultrabajo volumen (dos dosis de 480 ml cada una) con sabor naranja. Incluye 3 sobres identificados (Dosis 1, Dosis 2 Sobre A y Dosis 2 Sobre B) y un vaso graduado con línea de llenado de 480 ml.',
      facts: [
        { label: 'Volumen de solución', value: '2 dosis x 480 ml (1 L)' },
        { label: 'Agua obligatoria extra', value: '480 ml tras cada dosis' },
        { label: 'Ayuno total previo', value: '2 a 3 horas antes' }
      ],
      prepTip: {
        title: 'Atención a los 3 sobres y el vaso graduado de 480 ml',
        text: 'Para la DOSIS 1 se usa SOLO el sobre rotulado "DOSIS 1". Para la DOSIS 2 se vacían JUNTOS los sobres "DOSIS 2 SOBRE A" y "DOSIS 2 SOBRE B" en el vaso provisto. Agregá agua potable hasta la línea de 480 ml, revolvé bien con cuchara limpia hasta disolución total, volvé a completar hasta la marca si bajó el nivel y bebé todo en 30 minutos. Una vez preparada, conservar en heladera y usar dentro de las 6 horas.'
      },
      diet: {
        note: 'Finalizá el almuerzo liviano al menos 3 horas antes de comenzar la Dosis 1. Una vez iniciada la preparación, NO comas ningún alimento sólido ni lácteos hasta después del procedimiento.',
        allowed: BASE_DIET.allowed,
        forbidden: BASE_DIET.forbidden
      },
      shifts: {
        manana: {
          label: 'Turno Mañana',
          description: 'Régimen de dosis dividida en 2 días (recomendado)',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'bp-m-1',
                  time: 'Hasta las 13:00 hs',
                  title: 'Desayuno y almuerzo livianos sin fibras',
                  desc: 'Desayuno liviano y almuerzo ligero (pollo/pescado sin piel, arroz blanco, pan blanco). El almuerzo debe finalizar al menos 3 horas antes de comenzar la Dosis 1. Luego, solo líquidos claros.'
                },
                {
                  id: 'bp-m-2',
                  time: '18:00 a 20:00 hs',
                  title: 'DOSIS 1 (Sobre Dosis 1 en 480 ml)',
                  desc: 'Vaciá el sobre rotulado DOSIS 1 en el vaso suministrado, agregá agua potable hasta la línea de 480 ml, mezclá bien con cuchara limpia y bebé TODO el vaso durante los siguientes 30 minutos.',
                  hydration: 'Obligatorio enseguida: Rellená el vaso con agua potable hasta 480 ml y bebelo en los próximos 30 minutos. Luego continuá con líquidos claros adicionales durante la noche.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'bp-m-3',
                  time: '05:00 a 06:00 hs',
                  title: 'DOSIS 2 (Sobres 2A + 2B juntos en 480 ml)',
                  desc: 'Aproximadamente 10 a 12 horas después de la Dosis 1, vaciá JUNTOS los sobres DOSIS 2 SOBRE A y DOSIS 2 SOBRE B en el vaso provisto. Completá con agua potable hasta 480 ml, revolvé bien y bebé todo en 30 minutos.',
                  hydration: 'Obligatorio enseguida: Rellená nuevamente el vaso con 480 ml de agua potable y bebelo en los próximos 30 minutos. Podés tomar líquidos claros adicionales hasta 2–3 horas antes del estudio.',
                  critical: true
                },
                {
                  id: 'bp-m-4',
                  time: '2 a 3 hs antes del turno',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Asegurate de haber finalizado la Dosis 2 y el agua adicional al menos 2 a 3 horas antes de la colonoscopía. Desde ese momento no ingieras ningún líquido ni sólido.',
                  fasting: true
                }
              ]
            }
          ]
        },
        tarde: {
          label: 'Turno Tarde',
          description: 'Régimen de 2 dosis en el mismo día del estudio',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'bp-t-1',
                  time: 'Durante el día',
                  title: 'Desayuno y almuerzo livianos sin fibras',
                  desc: 'Sin frutas, verduras, semillas ni cereales integrales. A las 20:00 hs podés cenar únicamente un caldo claro colado y gelatina clara (sin color rojo ni violeta).'
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'bp-t-2',
                  time: '06:00 hs',
                  title: 'DOSIS 1 (Sobre Dosis 1 en 480 ml)',
                  desc: 'Vaciá el sobre DOSIS 1 en el vaso graduado, completá con agua potable hasta la marca de 480 ml, revolvé hasta disolver y bebé todo el contenido en 30 minutos.',
                  hydration: 'Obligatorio enseguida: Rellená el vaso con 480 ml de agua potable y bebelo durante los siguientes 30 minutos.',
                  critical: true
                },
                {
                  id: 'bp-t-3',
                  time: '08:30 a 09:00 hs',
                  title: 'DOSIS 2 (Sobres 2A + 2B juntos en 480 ml)',
                  desc: 'Con un mínimo de 2 horas desde el inicio de la Dosis 1, vaciá JUNTOS los sobres DOSIS 2 SOBRE A y DOSIS 2 SOBRE B en el vaso, completá con agua hasta 480 ml, mezclá y bebé todo en 30 minutos.',
                  hydration: 'Obligatorio enseguida: Rellená el vaso con 480 ml de agua potable y bebelo en los próximos 30 minutos. Luego líquidos claros hasta 2–3 horas antes del estudio.',
                  critical: true
                },
                {
                  id: 'bp-t-4',
                  time: '2 a 3 hs antes del turno',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Suspendé totalmente líquidos y sólidos al menos 2 a 3 horas antes de tu horario de estudio.',
                  fasting: true
                }
              ]
            }
          ]
        }
      },
      warnings: [
        'NO tomes medicamentos orales desde 2 horas antes de comenzar cada dosis ni hasta 1 hora después de terminarla.',
        'NO uses el contenido de los sobres sin diluir ni tomes otros laxantes adicionales mientras realizás esta preparación.',
        'Contraindicado en obstrucción o perforación gastrointestinal, gastroparesia, íleo, colitis tóxica o megacolon tóxico.',
        'Consultá especialmente con tu médico si tenés insuficiencia renal o cardíaca, diabetes, fenilcetonuria o déficit de G6PD.'
      ]
    },

    {
      id: 'novoprep',
      name: 'NOVOPREP',
      presentation: 'Polvo para reconstituir · Caja con 2 sobres',
      activeIngredient: 'Picosulfato de Sodio + Carbonato de Magnesio + Ácido Cítrico',
      boxCaption: 'Caja horizontal delgada blanca con lomo lateral izquierdo azul sólido',
      shortMeta: 'Bajo volumen de medicación (2 sobres) + abundante líquido claro',
      summary: 'Preparación de excelente tolerancia en 2 sobres de polvo que se disuelven cada uno en un vaso de agua fría. Su eficacia depende directamente de beber 2 litros de líquidos claros después de cada sobre.',
      facts: [
        { label: 'Contenido', value: '2 sobres (22,4 g c/u)' },
        { label: 'Disolución', value: '1 vaso de agua fría (150–250 ml)' },
        { label: 'Líquidos tras sobre', value: '2 litros de líquidos claros' }
      ],
      prepTip: {
        title: 'Cómo disolver correctamente cada sobre de NOVOPREP',
        text: 'Colocá el contenido de 1 sobre en un vaso con agua fría (150 a 250 ml) y revolvé durante 2 a 3 minutos hasta que el polvo se disuelva por completo. Es normal que el líquido haga una leve efervescencia y se entibie un poco: si se calienta, dejalo enfriar unos minutos antes de beberlo. Luego, tomá 2 litros de líquidos claros repartidos en las siguientes 2 horas.'
      },
      diet: {
        note: 'Desde 3 días antes evitá fibras (frutas, verduras, semillas y cereales integrales). Después de cada sobre es indispensable ingerir 2 litros de líquidos claros (aprox. 8 vasos) para lograr una limpieza óptima.',
        allowed: BASE_DIET.allowed,
        forbidden: BASE_DIET.forbidden
      },
      shifts: {
        manana: {
          label: 'Turno Mañana',
          description: 'Estudios realizados por la mañana (2 sobres)',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'np-m-1',
                  time: '12:00 a 13:00 hs',
                  title: 'Almuerzo liviano sin fibras (última comida sólida)',
                  desc: 'Pollo, pescado o carne magra con arroz blanco o fideos blancos sin salsa y gelatina clara. A partir de aquí, únicamente líquidos claros.'
                },
                {
                  id: 'np-m-2',
                  time: '16:00 a 17:00 hs',
                  title: 'PRIMER sobre de NOVOPREP',
                  desc: 'Disolvé 1 sobre en un vaso con agua fría (150 a 250 ml), revolvé durante 2 a 3 minutos (dejá enfriar si se entibia) y bebelo completo.',
                  hydration: 'Hidratación obligatoria: Durante las 2 horas siguientes, bebé 2 litros de líquidos claros (unos 8 vasos de agua, caldo colado, té o bebida isotónica clara).',
                  critical: true
                },
                {
                  id: 'np-m-3',
                  time: '21:00 a 22:00 hs',
                  title: 'SEGUNDO sobre de NOVOPREP',
                  desc: 'Disolvé el segundo sobre en 150 a 250 ml de agua fría, revolvé 2 a 3 minutos e ingerilo completo (si tu médico indicó esquema partido de madrugada, tomalo 5 a 6 horas antes del estudio).',
                  hydration: 'Hidratación obligatoria: Durante las 2 horas siguientes, bebé otros 2 litros de líquidos claros.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'np-m-4',
                  time: '3 a 4 hs antes del turno',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Permanecé en ayuno total de líquidos y sólidos durante las 3 a 4 horas previas al horario de la colonoscopía.',
                  fasting: true
                }
              ]
            }
          ]
        },
        tarde: {
          label: 'Turno Tarde',
          description: 'Estudios realizados por la tarde (esquema dividido)',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'np-t-1',
                  time: '12:00 a 13:00 hs',
                  title: 'Almuerzo liviano sin fibras',
                  desc: 'Pollo o pescado sin piel con arroz o fideos blancos y gelatina clara. Desde la tarde, solo líquidos claros sin gas (caldo colado, té, agua, gelatina clara).'
                },
                {
                  id: 'np-t-2',
                  time: '19:00 a 20:00 hs',
                  title: 'PRIMER sobre de NOVOPREP',
                  desc: 'Disolvé el primer sobre en 150 a 250 ml de agua fría, revolvé durante 2 a 3 minutos e ingerilo completo.',
                  hydration: 'Hidratación obligatoria: Tomá 2 litros de líquidos claros durante las siguientes 2 horas.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'np-t-3',
                  time: '07:00 a 08:00 hs',
                  title: 'SEGUNDO sobre de NOVOPREP',
                  desc: 'Disolvé el segundo sobre en 150 a 250 ml de agua fría, revolvé 2 a 3 minutos e ingerilo completo (al menos 5 a 6 horas antes del turno).',
                  hydration: 'Hidratación obligatoria: Bebé 2 litros de líquidos claros durante las siguientes 2 horas, terminando antes del inicio del ayuno.',
                  critical: true
                },
                {
                  id: 'np-t-4',
                  time: '3 horas antes',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Durante las 3 horas previas al procedimiento no ingieras agua ni alimentos.',
                  fasting: true
                }
              ]
            }
          ]
        }
      },
      warnings: [
        'No bebas únicamente agua sola en exceso sin electrolitos: alterná agua con caldos colados o bebidas isotónicas claras (no rojas ni violetas) para mantener el equilibrio de sales.',
        'Evitá tomar medicación oral habitual desde 1 hora antes hasta 2 horas después de cada sobre.',
        'Contraindicado en insuficiencia renal grave, hipermagnesemia, insuficiencia cardíaca congestiva, retención gástrica, obstrucción o perforación gastrointestinal y colitis tóxica.',
        'Consultá previamente a tu médico si sos diabético, hipertenso, estás embarazada o tomás anticoagulantes.'
      ]
    },

    {
      id: 'sulfodom',
      name: 'SULFODOM',
      presentation: 'Solución oral · 2 frascos de 177 ml + vaso 480 ml',
      activeIngredient: 'Sulfato de Sodio + Sulfato de Potasio + Sulfato de Magnesio',
      boxCaption: 'Caja blanca profunda con franja azul superior y vaso graduado de 480 ml',
      shortMeta: 'Solución de sulfatos en dosis dividida (2 frascos + agua)',
      summary: 'Solución osmótica de sales de sulfato en 2 frascos concentrados de 177 ml con vaso dosificador incluido. Cada frasco se diluye hasta la línea de 480 ml y se acompaña de 1 litro adicional de agua potable.',
      facts: [
        { label: 'Contenido', value: '2 frascos (177 ml c/u) + vaso' },
        { label: 'Dilución por frasco', value: 'Hasta marca de 480 ml' },
        { label: 'Agua extra por toma', value: '1 litro (2 vasos de 480 ml)' }
      ],
      prepTip: {
        title: 'Cómo diluir cada frasco de SULFODOM en el vaso provisto',
        text: 'NO bebas nunca la solución directamente del frasco sin diluir. Volcá todo el contenido de 1 frasco (177 ml) dentro del vaso suministrado, agregá agua potable fresca hasta la línea de llenado marcada (480 ml), mezclá bien y bebé todo el vaso. Durante la hora siguiente, debés beber 1 litro más de agua potable (equivale a llenar 2 veces más el mismo vaso hasta la marca).'
      },
      diet: {
        note: 'El día previo al estudio solo se permite un desayuno liviano y luego líquidos claros (no cenar alimentos sólidos). Nada de leche, cremas, alcohol ni líquidos de color rojo o violeta.',
        allowed: BASE_DIET.allowed,
        forbidden: BASE_DIET.forbidden
      },
      shifts: {
        manana: {
          label: 'Turno Mañana',
          description: 'Esquema estándar en dosis dividida para estudios por la mañana',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'sd-m-1',
                  time: 'Por la mañana',
                  title: 'Desayuno liviano y luego solo líquidos claros',
                  desc: 'Desayuno ligero sin lácteos ni fibra. Durante el resto del día, consumí únicamente líquidos claros permitidos (agua, té, caldo colado, gelatina clara). No cenes alimentos sólidos.'
                },
                {
                  id: 'sd-m-2',
                  time: '18:00 a 19:00 hs',
                  title: 'PRIMER frasco de SULFODOM (diluido a 480 ml)',
                  desc: 'Colocá el contenido del primer frasco (177 ml) en el vaso suministrado, completá con agua potable fresca hasta la línea de 480 ml, mezclá y bebé todo el vaso.',
                  hydration: 'Hidratación obligatoria: Durante la hora siguiente, bebé 1 litro adicional de agua potable (2 vasos llenos hasta la marca de 480 ml).',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'sd-m-3',
                  time: '05:00 a 06:00 hs',
                  title: 'SEGUNDO frasco de SULFODOM (diluido a 480 ml)',
                  desc: 'Entre 10 y 12 horas después de la primera toma, volcá el segundo frasco (177 ml) en el vaso graduado, agregá agua fresca hasta la línea de 480 ml, mezclá y bebé todo el contenido.',
                  hydration: 'Hidratación obligatoria: Durante la hora siguiente, bebé 1 litro más de agua potable (2 vasos de 480 ml). Terminá el último vaso al menos 2 a 3 horas antes del estudio.',
                  critical: true
                },
                {
                  id: 'sd-m-4',
                  time: '2 a 3 hs antes del turno',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Una vez terminado el último vaso de agua (al menos 2 a 3 horas antes del examen), no ingieras más líquidos ni sólidos, ni mastiques chicle.',
                  fasting: true
                }
              ]
            }
          ]
        },
        tarde: {
          label: 'Turno Tarde',
          description: 'Esquema estándar en dosis dividida para estudios por la tarde',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'sd-t-1',
                  time: 'Hasta el mediodía',
                  title: 'Desayuno o almuerzo liviano y luego líquidos claros',
                  desc: 'Sin frutas, verduras, semillas ni lácteos. A partir de la tarde, únicamente líquidos claros permitidos (sin cena sólida).'
                },
                {
                  id: 'sd-t-2',
                  time: '20:00 hs',
                  title: 'PRIMER frasco de SULFODOM (diluido a 480 ml)',
                  desc: 'Colocá el primer frasco (177 ml) en el vaso suministrado, agregá agua fresca hasta la línea de 480 ml, mezclá y bebé todo el líquido del vaso.',
                  hydration: 'Hidratación obligatoria: Durante la hora siguiente, bebé 1 litro más de agua potable (2 vasos hasta la línea de 480 ml).',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'sd-t-3',
                  time: '08:00 hs',
                  title: 'SEGUNDO frasco de SULFODOM (diluido a 480 ml)',
                  desc: 'Colocá el segundo frasco (177 ml) en el vaso provisto, agregá agua fresca hasta la línea de 480 ml, mezclá y bebé todo el contenido.',
                  hydration: 'Hidratación obligatoria: Durante la hora siguiente, bebé 1 litro adicional de agua potable (2 vasos de 480 ml).',
                  critical: true
                },
                {
                  id: 'sd-t-4',
                  time: '2 a 3 hs antes del turno',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Finalizá el último vaso de agua al menos 2 a 3 horas antes del procedimiento. Luego mantené ayuno total hasta finalizar el estudio.',
                  fasting: true
                }
              ]
            }
          ]
        }
      },
      warnings: [
        'Nunca ingieras el contenido de los frascos sin diluir con agua hasta la línea de 480 ml del vaso provisto.',
        'Completar el litro adicional de agua después de cada frasco es fundamental para evitar deshidratación y lograr una limpieza adecuada del colon.',
        'Consultá previamente a tu médico si tenés insuficiencia renal, antecedentes de arritmias, insuficiencia cardíaca, gota, diabetes, embarazo o si tomás medicamentos que alteren los electrolitos.',
        'Contraindicado en obstrucción o perforación gastrointestinal, retención gástrica, íleo, colitis tóxica o megacolon tóxico.'
      ]
    },

    {
      id: 'barex',
      name: 'BAREX',
      presentation: 'Polvo para solución oral · Bidón 4 L (y Barex 70)',
      activeIngredient: 'Polietilenglicol (PEG) 3350 + Electrolitos',
      boxCaption: 'Bidón blanco de 4 litros (280 g) o 4 potes de Barex 70',
      shortMeta: 'Solución isoosmótica de alto volumen (4 litros)',
      summary: 'Evacuante intestinal clásico de alto perfil de seguridad hidroelectrolítica. Se prepara con agua potable hasta completar 4 litros de solución saborizada (1 bidón de 280 g, o bien 4 envases de Barex 70 reconstituidos a 1 litro cada uno).',
      facts: [
        { label: 'Volumen a beber', value: '4 litros de solución' },
        { label: 'Presentaciones', value: 'Bidón 280 g / Barex 70 / Barex-S' },
        { label: 'Ayuno total previo', value: '3 a 4 horas antes' }
      ],
      prepTip: {
        title: 'Cómo preparar BAREX antes de comenzar',
        text: 'Agregá agua potable fría al bidón de BAREX (280 g) hasta la línea marcada de 4 litros y agitá enérgicamente hasta disolver por completo el polvo (si tenés BAREX 70, prepará cada pote de 70 g en 1 litro de agua hasta obtener 4 litros en total). Guardalo en la heladera: bien frío se tolera mucho mejor. No agregues jugos, azúcar ni otros ingredientes. Consumir dentro de las 48 horas.'
      },
      diet: {
        note: 'Desde 48 a 72 horas antes del estudio, evitá frutas, verduras, semillas y cereales integrales. A partir de la última comida liviana del día previo, solo líquidos claros sin gas.',
        allowed: BASE_DIET.allowed,
        forbidden: BASE_DIET.forbidden
      },
      shifts: {
        manana: {
          label: 'Turno Mañana',
          description: 'Estudios realizados entre las 08:00 y las 13:00 hs',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'b-m-1',
                  time: 'Por la mañana',
                  title: 'Preparar el bidón y enfriar en la heladera',
                  desc: 'Reconstituí el polvo de BAREX con agua potable hasta la marca de 4 litros, agitá bien hasta disolución total y llevá a la heladera. Desayuno liviano sin lácteos ni fibras (té o café sin leche y galletitas de agua).'
                },
                {
                  id: 'b-m-2',
                  time: '12:00 hs',
                  title: 'Última comida sólida liviana',
                  desc: 'Pollo sin piel, pescado o carne magra sola, con arroz blanco o fideos blancos sin salsa. Postre: gelatina clara (no roja ni violeta). A partir de este momento no comas más alimentos sólidos.'
                },
                {
                  id: 'b-m-3',
                  time: '17:00 a 21:00 hs',
                  title: 'Toma completa de BAREX (4 litros)',
                  desc: 'Comenzá a beber 1 vaso grande (250 ml) bien frío cada 15 minutos hasta completar los 4 litros del bidón (aproximadamente 16 vasos en 4 horas). Es preferible tomar cada vaso completo de una vez en lugar de sorbos continuos.',
                  hydration: 'Hidratación: Luego de finalizar los 4 litros, podés continuar tomando líquidos claros sin gas a voluntad.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'b-m-4',
                  time: 'Hasta 3–4 hs antes',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Durante las 3 a 4 horas previas al horario de tu colonoscopía no debés ingerir agua, mate, caramelos ni chicles. Concurrí acompañado.',
                  fasting: true
                }
              ]
            }
          ]
        },
        tarde: {
          label: 'Turno Tarde',
          description: 'Estudios realizados a partir de las 14:00 hs (dosis dividida)',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'b-t-1',
                  time: 'Por la mañana',
                  title: 'Preparar el bidón de 4 litros y refrigerar',
                  desc: 'Disolvé BAREX con agua potable hasta la marca de 4 litros y guardalo en la heladera para que esté bien frío.'
                },
                {
                  id: 'b-t-2',
                  time: '12:00 hs',
                  title: 'Almuerzo liviano sin fibras',
                  desc: 'Pollo, pescado o carne magra con arroz blanco o fideos blancos sin salsa, más gelatina clara. Desde las 16:00 hs, solo líquidos claros sin gas (caldo colado, té, agua, gelatina clara).'
                },
                {
                  id: 'b-t-3',
                  time: '19:00 a 21:00 hs',
                  title: 'Primera mitad de BAREX (2 litros)',
                  desc: 'Tomá 1 vaso grande (250 ml) cada 15 minutos hasta completar los primeros 2 litros (8 vasos). Guardá los 2 litros restantes en la heladera.',
                  hydration: 'Hidratación: Mantené una buena ingesta de líquidos claros sin gas durante la noche.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'b-t-4',
                  time: '07:00 a 09:00 hs',
                  title: 'Segunda mitad de BAREX (2 litros restantes)',
                  desc: 'Bebé 1 vaso grande (250 ml) bien frío cada 15 minutos hasta completar los últimos 2 litros del envase (8 vasos). Finalizá la toma al menos 4 horas antes del turno.',
                  hydration: 'Hidratación: Podés beber líquidos claros adicionales hasta el inicio del ayuno.',
                  critical: true
                },
                {
                  id: 'b-t-5',
                  time: '3 a 4 hs antes del turno',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'No ingieras ningún líquido ni sólido durante las 3 a 4 horas previas al procedimiento (ni agua, ni chicles, ni cigarrillos).',
                  fasting: true
                }
              ]
            }
          ]
        }
      },
      warnings: [
        'Contraindicado en sospecha o diagnóstico de obstrucción intestinal, perforación gastrointestinal, íleo, retención gástrica, colitis tóxica o megacolon tóxico.',
        'Las evacuaciones acuosas suelen comenzar aproximadamente 1 hora después de iniciar la toma: permanecé cerca de un baño.',
        'No tomes medicación oral dentro de la hora previa al inicio de BAREX, ya que podría eliminarse sin absorberse.',
        'Si padecés diabetes, insuficiencia renal, insuficiencia cardíaca, estás embarazada o tomás anticoagulantes, consultá previamente a tu médico.'
      ]
    },

    {
      id: 'fosfo-dom',
      name: 'FOSFO-DOM',
      presentation: 'Solución oral · Frasco de 45 ml (habitualmente 2 frascos)',
      activeIngredient: 'Fosfato Monosódico + Fosfato Disódico',
      boxCaption: 'Caja vertical angosta blanca con banda horizontal azul superior (45 ml)',
      shortMeta: 'Solución salina concentrada en bajo volumen (diluir siempre)',
      summary: 'Purgante osmótico salino en frascos pequeños de 45 ml. Para una colonoscopía completa el médico suele indicar 2 frascos de 45 ml separados por 10 a 12 horas, siempre diluidos en agua o jugo claro y acompañados de abundante hidratación.',
      facts: [
        { label: 'Dosis habitual', value: '2 frascos de 45 ml' },
        { label: 'Forma de toma', value: 'Diluido en 1 vaso (250 ml)' },
        { label: 'Hidratación clave', value: 'Min. 1,5 L tras cada toma' }
      ],
      prepTip: {
        title: 'Siempre diluir antes de ingerir y beber abundante líquido',
        text: 'Nunca bebas el contenido del frasco puro. Diluí cada frasco de 45 ml en un vaso grande (250 ml) de agua fría o jugo de manzana/pomelo colado sin pulpa. Inmediatamente después, bebé al menos 1 a 1,5 litros adicionales de líquidos claros sin gas para proteger tus riñones y evitar la deshidratación.'
      },
      diet: {
        note: 'Durante toda la preparación con fosfatos es fundamental mantener una hidratación abundante con agua y líquidos claros sin gas, evitando lácteos, fibras y bebidas rojas o violetas.',
        allowed: BASE_DIET.allowed,
        forbidden: BASE_DIET.forbidden
      },
      shifts: {
        manana: {
          label: 'Turno Mañana',
          description: 'Estudios realizados por la mañana (2 frascos de 45 ml)',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'fd-m-1',
                  time: '12:00 hs',
                  title: 'Almuerzo liviano o dieta líquida clara',
                  desc: 'Caldo colado, pollo o pescado sin piel con arroz blanco y gelatina clara (o dieta líquida exclusiva si tu médico así lo indicó). A partir de las 13:00 hs, solo líquidos claros.'
                },
                {
                  id: 'fd-m-2',
                  time: '19:00 hs',
                  title: 'Primer frasco de FOSFO-DOM (45 ml)',
                  desc: 'Diluí el contenido de 1 frasco (45 ml) en un vaso grande (250 ml) de agua fresca o jugo claro sin pulpa y bebelo completo.',
                  hydration: 'Hidratación obligatoria: Bebé al menos 1 a 1,5 litros (4 a 6 vasos grandes) de agua o líquidos claros durante las siguientes 2 horas.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'fd-m-3',
                  time: '05:00 a 06:00 hs',
                  title: 'Segundo frasco de FOSFO-DOM (45 ml)',
                  desc: 'Entre 10 y 12 horas después del primero (y al menos 4 horas antes del estudio), diluí el segundo frasco (45 ml) en 1 vaso de 250 ml de agua fresca y bebelo completo.',
                  hydration: 'Hidratación obligatoria: Bebé al menos 1 litro adicional de agua o líquidos claros en la hora siguiente.',
                  critical: true
                },
                {
                  id: 'fd-m-4',
                  time: '3 horas antes',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'Suspendé todo tipo de líquidos y sólidos al menos 3 horas antes de tu turno.',
                  fasting: true
                }
              ]
            }
          ]
        },
        tarde: {
          label: 'Turno Tarde',
          description: 'Estudios realizados por la tarde (2 frascos de 45 ml)',
          days: [
            {
              dayTitle: 'Día previo al estudio',
              steps: [
                {
                  id: 'fd-t-1',
                  time: '12:00 hs',
                  title: 'Almuerzo liviano sin fibras',
                  desc: 'Carne magra, pollo o pescado sin piel con arroz blanco o fideos blancos y gelatina clara. A partir de la tarde, únicamente líquidos claros sin gas.'
                },
                {
                  id: 'fd-t-2',
                  time: '20:00 hs',
                  title: 'Primer frasco de FOSFO-DOM (45 ml)',
                  desc: 'Diluí 1 frasco de 45 ml en un vaso de 250 ml de agua fresca o jugo colado claro e ingerilo completo.',
                  hydration: 'Hidratación obligatoria: Bebé al menos 1 a 1,5 litros de agua o líquidos claros en las horas siguientes.',
                  critical: true
                }
              ]
            },
            {
              dayTitle: 'Día del estudio',
              steps: [
                {
                  id: 'fd-t-3',
                  time: '08:00 hs',
                  title: 'Segundo frasco de FOSFO-DOM (45 ml)',
                  desc: 'Diluí el segundo frasco de 45 ml en un vaso de 250 ml de agua fresca e ingerilo completo.',
                  hydration: 'Hidratación obligatoria: Bebé al menos 1 a 1,5 litros de agua o líquidos claros hasta el inicio del ayuno.',
                  critical: true
                },
                {
                  id: 'fd-t-4',
                  time: '3 horas antes',
                  title: 'Ayuno absoluto (nada por boca)',
                  desc: 'No ingieras líquidos ni sólidos durante las 3 horas previas al examen.',
                  fasting: true
                }
              ]
            }
          ]
        }
      },
      warnings: [
        'PRECAUCIÓN RENAL Y CARDÍACA MUY IMPORTANTE: No debe utilizarse en pacientes con insuficiencia renal, insuficiencia cardíaca congestiva, hipertensión no controlada, ascitis, deshidratación o desequilibrios electrolíticos. Consultá siempre a tu médico si tenés más de 65 años o tomás diuréticos, IECA, ARA-II o antiinflamatorios (AINEs).',
        'No excedas nunca la dosis de 2 frascos de 45 ml en un período de 24 horas ni omitas la hidratación abundante posterior a cada toma.',
        'Contraindicado en obstrucción intestinal, megacolon, enfermedad inflamatoria intestinal activa o embarazo sin indicación médica expresa.'
      ]
    }
  ];

  // Exposición limpia en namespace global (compatible con file:// y http://)
  global.ColonPrepData = {
    medications: MEDICATIONS,
    commonFaqs: COMMON_FAQS,
    getPackagingSvg(id, context = 'card') {
      const builder = PACKAGING_SVGS[id];
      return builder ? builder(context) : '';
    }
  };
})(window);
