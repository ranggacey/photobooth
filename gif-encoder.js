// Lightweight zero-dependency pure-JS GIF89a encoder (LZW + 6x6x6 + grayscale 256-color palette)
// Works 100% offline in browsers including file:// and mobile Safari/Chrome
(() => {
  "use strict";

  // Build fixed 256-color web-safe + refined grayscale palette (216 RGB cube + 40 grays)
  const PALETTE = new Uint8Array(256 * 3);
  let pIdx = 0;
  const steps = [0, 51, 102, 153, 204, 255];
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        PALETTE[pIdx++] = steps[r];
        PALETTE[pIdx++] = steps[g];
        PALETTE[pIdx++] = steps[b];
      }
    }
  }
  for (let i = 0; i < 40; i++) {
    const v = Math.round((i / 39) * 255);
    PALETTE[pIdx++] = v;
    PALETTE[pIdx++] = v;
    PALETTE[pIdx++] = v;
  }

  function quantizeRGBA(rgba, width, height) {
    const n = width * height;
    const out = new Uint8Array(n);
    // Ordered Bayer 2x2 subtle dithering for smooth skin tones & pastel gradients
    const bayer = [
      [-10, 6],
      [10, -6]
    ];
    for (let y = 0; y < height; y++) {
      const rowOff = y * width;
      const bRow = bayer[y & 1];
      for (let x = 0; x < width; x++) {
        const i = (rowOff + x) * 4;
        const d = bRow[x & 1];
        const r = Math.max(0, Math.min(255, rgba[i] + d));
        const g = Math.max(0, Math.min(255, rgba[i + 1] + d));
        const b = Math.max(0, Math.min(255, rgba[i + 2] + d));
        const ri = Math.round(r / 51);
        const gi = Math.round(g / 51);
        const bi = Math.round(b / 51);
        out[rowOff + x] = ri * 36 + gi * 6 + bi;
      }
    }
    return out;
  }

  function lzwEncode(indices, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    const maxCode = 4096;

    const out = [];
    let bitBuf = 0;
    let bitCount = 0;

    function emit(code) {
      bitBuf |= code << bitCount;
      bitCount += codeSize;
      while (bitCount >= 8) {
        out.push(bitBuf & 0xff);
        bitBuf >>= 8;
        bitCount -= 8;
      }
    }

    let dict = new Map();
    emit(clearCode);

    if (indices.length > 0) {
      let prefix = indices[0];
      for (let i = 1; i < indices.length; i++) {
        const k = indices[i];
        const key = (prefix << 8) | k;
        const found = dict.get(key);
        if (found !== undefined) {
          prefix = found;
        } else {
          emit(prefix);
          if (nextCode < maxCode) {
            dict.set(key, nextCode++);
            if (nextCode > (1 << codeSize) && codeSize < 12) {
              codeSize++;
            }
          } else {
            emit(clearCode);
            dict = new Map();
            codeSize = minCodeSize + 1;
            nextCode = eoiCode + 1;
          }
          prefix = k;
        }
      }
      emit(prefix);
    }

    emit(eoiCode);
    if (bitCount > 0) out.push(bitBuf & 0xff);
    return out;
  }

  function encodeGIF(frames, width, height, delayCs = 18) {
    const bytes = [];
    const writeStr = (s) => {
      for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
    };
    const write16 = (v) => {
      bytes.push(v & 0xff, (v >> 8) & 0xff);
    };

    // Header
    writeStr("GIF89a");
    // Logical Screen Descriptor
    write16(width);
    write16(height);
    bytes.push(0xf7, 0x00, 0x00); // Global color table flag, 8-bit, 256 colors

    // Global Color Table
    for (let i = 0; i < PALETTE.length; i++) bytes.push(PALETTE[i]);

    // Netscape Looping Application Extension (infinite loop)
    bytes.push(0x21, 0xff, 0x0b);
    writeStr("NETSCAPE2.0");
    bytes.push(0x03, 0x01, 0x00, 0x00, 0x00);

    // Frames
    for (const rgba of frames) {
      // Graphic Control Extension
      bytes.push(0x21, 0xf9, 0x04, 0x04);
      write16(delayCs);
      bytes.push(0x00, 0x00);

      // Image Descriptor
      bytes.push(0x2c);
      write16(0);
      write16(0);
      write16(width);
      write16(height);
      bytes.push(0x00); // No local color table

      // LZW Image Data
      const minCodeSize = 8;
      bytes.push(minCodeSize);
      const indexed = quantizeRGBA(rgba, width, height);
      const compressed = lzwEncode(indexed, minCodeSize);
      for (let i = 0; i < compressed.length; i += 255) {
        const chunkLen = Math.min(255, compressed.length - i);
        bytes.push(chunkLen);
        for (let j = 0; j < chunkLen; j++) bytes.push(compressed[i + j]);
      }
      bytes.push(0x00); // Block terminator
    }

    // Trailer
    bytes.push(0x3b);
    return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
  }

  window.SimpleGIF = { encodeGIF };
})();
