/**
 * qr.js — Generador de códigos QR ISO/IEC 18004 en JavaScript Vanilla puro (sin dependencias externas)
 * Soporta modo Byte (UTF-8), nivel de corrección de errores M (15%), versiones 1 a 10 (hasta 213 bytes).
 * Produce una matriz booleana verificada y un SVG vectorial nítido con zona de silencio reglamentaria.
 */

(function (global) {
  'use strict';

  /* ========================================================================
     Tablas ISO/IEC 18004 (Nivel de corrección M, Versiones 1 a 10)
     Formato: [totalCodewords, ecCodewordsPerBlock, group1Blocks, group1DataCw, group2Blocks, group2DataCw]
     ======================================================================== */
  const VERSION_M_SPEC = {
    1:  [26,  10, 1, 16, 0, 0],
    2:  [44,  16, 1, 28, 0, 0],
    3:  [70,  26, 1, 44, 0, 0],
    4:  [100, 18, 2, 32, 0, 0],
    5:  [134, 24, 2, 43, 0, 0],
    6:  [172, 16, 4, 27, 0, 0],
    7:  [196, 18, 4, 31, 0, 0],
    8:  [242, 22, 2, 38, 2, 39],
    9:  [292, 22, 3, 36, 2, 37],
    10: [346, 26, 4, 43, 1, 44]
  };

  /* Coordenadas de patrones de alineación por versión */
  const ALIGNMENT_CENTERS = {
    1:  [],
    2:  [6, 18],
    3:  [6, 22],
    4:  [6, 26],
    5:  [6, 30],
    6:  [6, 34],
    7:  [6, 22, 38],
    8:  [6, 24, 42],
    9:  [6, 26, 46],
    10: [6, 28, 50]
  };

  /* Aritmética en campo finito GF(256), polinomio primitivo 0x11D */
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGaloisTables() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const msg = new Uint8Array(data.length + ecCount);
    msg.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = msg[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          msg[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return msg.slice(data.length);
  }

  /* Bits BCH de formato (15 bits) para nivel M (indicador 00) y máscara 0..7 */
  function computeFormatBits(maskPattern) {
    const data = (0b00 << 3) | (maskPattern & 0b111); // 00 = ECC Level M
    let rem = data << 10;
    const poly = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) {
        rem ^= poly << (i - 10);
      }
    }
    return ((data << 10) | rem) ^ 0b101010000010010;
  }

  /* Bits Golay de versión (18 bits) para versiones >= 7 */
  function computeVersionBits(version) {
    let rem = version << 12;
    const poly = 0b1111100100101;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) {
        rem ^= poly << (i - 12);
      }
    }
    return (version << 12) | rem;
  }

  function encodeUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code < 0x80) bytes.push(code);
      else if (code < 0x800) bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      else bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
    return bytes;
  }

  function selectVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const [, , g1b, g1d, g2b, g2d] = VERSION_M_SPEC[v];
      const dataCapacityBytes = g1b * g1d + g2b * g2d;
      const charCountBits = v <= 9 ? 8 : 16;
      const requiredBits = 4 + charCountBits + byteLen * 8;
      if (requiredBits <= dataCapacityBytes * 8) {
        return v;
      }
    }
    throw new Error('La dirección web supera el máximo permitido para el código QR (213 bytes).');
  }

  function buildCodewords(bytes, version) {
    const [, ecPerBlock, g1b, g1d, g2b, g2d] = VERSION_M_SPEC[version];
    const totalDataBytes = g1b * g1d + g2b * g2d;
    const bits = [];

    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    };

    // Modo Byte (0100) + longitud + bytes
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);

    // Terminador (hasta 4 ceros) y relleno a múltiplo de 8
    const capacityBits = totalDataBytes * 8;
    const terminator = Math.min(4, capacityBits - bits.length);
    for (let i = 0; i < terminator; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    // Convertir a bytes y completar con pad bytes alternados (0xEC, 0x11)
    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byteVal = 0;
      for (let j = 0; j < 8; j++) byteVal = (byteVal << 1) | bits[i + j];
      dataCw.push(byteVal);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCw.length < totalDataBytes) {
      dataCw.push(padBytes[padIdx]);
      padIdx ^= 1;
    }

    // Dividir en bloques y calcular Reed-Solomon por bloque
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1b; i++) {
      const slice = dataCw.slice(offset, offset + g1d);
      offset += g1d;
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, ecPerBlock));
    }
    for (let i = 0; i < g2b; i++) {
      const slice = dataCw.slice(offset, offset + g2d);
      offset += g2d;
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, ecPerBlock));
    }

    // Intercalar bloques de datos y luego bloques de corrección
    const result = [];
    const maxDataLen = Math.max(g1d, g2d);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) {
        if (i < blk.length) result.push(blk[i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (const blk of ecBlocks) {
        result.push(blk[i]);
      }
    }
    return result;
  }

  function createBaseMatrix(version) {
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunction = Array.from({ length: size }, () => new Uint8Array(size));

    const setFn = (r, c, dark) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunction[r][c] = 1;
    };

    // 3 patrones buscadores (7x7) + separadores blancos
    const drawFinder = (top, left) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = top + dr;
          const c = left + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          const dark = dist !== 2 && dist !== 4;
          setFn(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Patrones de alineación (5x5)
    const centers = ALIGNMENT_CENTERS[version];
    for (const cr of centers) {
      for (const cc of centers) {
        const overlapsFinder =
          (cr <= 8 && cc <= 8) ||
          (cr <= 8 && cc >= size - 9) ||
          (cr >= size - 9 && cc <= 8);
        if (overlapsFinder) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFn(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    // Líneas de temporización
    for (let i = 8; i < size - 8; i++) {
      if (!isFunction[6][i]) setFn(6, i, i % 2 === 0);
      if (!isFunction[i][6]) setFn(i, 6, i % 2 === 0);
    }

    // Módulo oscuro fijo + reserva de áreas de formato
    setFn(size - 8, 8, true);
    for (let i = 0; i <= 8; i++) {
      if (!isFunction[8][i]) setFn(8, i, false);
      if (!isFunction[i][8]) setFn(i, 8, false);
    }
    for (let i = size - 8; i < size; i++) {
      if (!isFunction[8][i]) setFn(8, i, false);
      if (!isFunction[i][8]) setFn(i, 8, false);
    }

    // Información de versión para versiones >= 7
    if (version >= 7) {
      const vBits = computeVersionBits(version);
      for (let i = 0; i < 18; i++) {
        const dark = Boolean((vBits >>> i) & 1);
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFn(a, b, dark);
        setFn(b, a, dark);
      }
    }

    return { size, modules, isFunction };
  }

  function placeDataBits(base, codewords) {
    const { size, modules, isFunction } = base;
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;

    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5; // Saltar columna de temporización
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunction[r][c]) {
            let dark = false;
            if (bitIdx < totalBits) {
              const byteVal = codewords[bitIdx >>> 3];
              dark = Boolean((byteVal >>> (7 - (bitIdx & 7))) & 1);
              bitIdx++;
            }
            modules[r][c] = dark ? 1 : 0;
          }
        }
      }
      upward = !upward;
    }
  }

  function maskBit(pattern, r, c) {
    switch (pattern) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function drawFormatBits(modules, size, maskPattern) {
    const bits = computeFormatBits(maskPattern);
    // Alrededor del buscador superior izquierdo
    for (let i = 0; i <= 5; i++) modules[8][i] = (bits >>> (14 - i)) & 1;
    modules[8][7] = (bits >>> 8) & 1;
    modules[8][8] = (bits >>> 7) & 1;
    modules[7][8] = (bits >>> 6) & 1;
    for (let i = 9; i < 15; i++) modules[14 - i][8] = (bits >>> (14 - i)) & 1;

    // Inferior izquierdo y superior derecho
    for (let i = 0; i < 7; i++) modules[size - 1 - i][8] = (bits >>> (14 - i)) & 1;
    for (let i = 7; i < 15; i++) modules[8][size - 15 + i] = (bits >>> (14 - i)) & 1;
  }

  function evaluatePenalty(modules, size) {
    let penalty = 0;

    // Regla 1: corridas de 5+ módulos iguales en filas y columnas
    for (let r = 0; r < size; r++) {
      let runColor = modules[r][0];
      let runLen = 1;
      for (let c = 1; c < size; c++) {
        if (modules[r][c] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = modules[r][c];
          runLen = 1;
        }
      }
    }
    for (let c = 0; c < size; c++) {
      let runColor = modules[0][c];
      let runLen = 1;
      for (let r = 1; r < size; r++) {
        if (modules[r][c] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = modules[r][c];
          runLen = 1;
        }
      }
    }

    // Regla 2: bloques 2x2 del mismo color
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = modules[r][c];
        if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    // Regla 4: proporción de módulos oscuros respecto al 50%
    let darkCount = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (modules[r][c]) darkCount++;
      }
    }
    const percent = (darkCount * 100) / (size * size);
    const k = Math.floor(Math.abs(percent - 50) / 5);
    penalty += k * 10;

    return penalty;
  }

  /**
   * Genera la matriz QR óptima (evaluando las 8 máscaras estándar).
   */
  function generateMatrix(text) {
    const bytes = encodeUtf8Bytes(String(text || '').trim());
    if (bytes.length === 0) {
      throw new Error('Ingresá una dirección web válida para generar el código QR.');
    }
    const version = selectVersion(bytes.length);
    const codewords = buildCodewords(bytes, version);
    const base = createBaseMatrix(version);
    placeDataBits(base, codewords);

    let bestMask = 0;
    let bestScore = Infinity;
    let bestModules = null;

    for (let mask = 0; mask < 8; mask++) {
      const candidate = base.modules.map((row) => Uint8Array.from(row));
      for (let r = 0; r < base.size; r++) {
        for (let c = 0; c < base.size; c++) {
          if (!base.isFunction[r][c] && maskBit(mask, r, c)) {
            candidate[r][c] ^= 1;
          }
        }
      }
      drawFormatBits(candidate, base.size, mask);
      const score = evaluatePenalty(candidate, base.size);
      if (score < bestScore) {
        bestScore = score;
        bestMask = mask;
        bestModules = candidate;
      }
    }

    return {
      version,
      mask: bestMask,
      size: base.size,
      modules: bestModules
    };
  }

  /**
   * Construye un SVG nítido y accesible del código QR con zona de silencio de 4 módulos.
   */
  function generateSvg(text, options = {}) {
    const {
      quietZone = 4,
      darkColor = '#0A2540',
      lightColor = '#FFFFFF',
      title = 'Código QR de acceso a la guía de preparación para colonoscopía',
      ariaLabel = `Código QR que dirige a ${text}`
    } = options;

    const qr = generateMatrix(text);
    const viewSize = qr.size + quietZone * 2;
    const pathParts = [];

    for (let r = 0; r < qr.size; r++) {
      let c = 0;
      while (c < qr.size) {
        if (qr.modules[r][c]) {
          const start = c;
          while (c < qr.size && qr.modules[r][c]) c++;
          const runLen = c - start;
          pathParts.push(`M${start + quietZone},${r + quietZone}h${runLen}v1h-${runLen}z`);
        } else {
          c++;
        }
      }
    }

    const esc = (s) =>
      String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" shape-rendering="crispEdges" role="img" aria-label="${esc(ariaLabel)}">` +
      `<title>${esc(title)}</title>` +
      `<rect width="${viewSize}" height="${viewSize}" fill="${lightColor}"/>` +
      `<path d="${pathParts.join('')}" fill="${darkColor}"/>` +
      `</svg>`
    );
  }

  global.ColonPrepQR = {
    generateMatrix,
    generateSvg
  };
})(window);
