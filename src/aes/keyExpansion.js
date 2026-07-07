// AES-128 Key Expansion
import { S_BOX, RCON } from '../data/aesConstants.js';
import { bytesToState } from '../utils/matrixUtils.js';
import { byteToHex } from '../utils/byteUtils.js';

// Rotate a 4-byte word left by 1 position
export function rotWord(word) {
  return [word[1], word[2], word[3], word[0]];
}

// Substitute each byte in a word using S-Box
export function subWord(word) {
  return word.map(b => S_BOX[b]);
}

// Key Expansion: generate 44 words (W[0]-W[43]) and 11 round keys (RK0-RK10)
// Returns trace data for visualization
export function keyExpansion(keyBytes) {
  const words = [];
  const gFunctionSteps = [];

  // Initialize W[0]-W[3] from the original key
  for (let i = 0; i < 4; i++) {
    const value = [keyBytes[i * 4], keyBytes[i * 4 + 1], keyBytes[i * 4 + 2], keyBytes[i * 4 + 3]];
    words.push({
      index: i,
      value: [...value],
      source: 'Initial key'
    });
  }

  // Generate W[4]-W[43]
  for (let i = 4; i < 44; i++) {
    let temp = [...words[i - 1].value];
    let source = `W[${i - 4}] XOR W[${i - 1}]`;

    if (i % 4 === 0) {
      const round = i / 4;
      const inputWord = [...temp];
      const rotated = rotWord(temp);
      const substituted = subWord(rotated);
      const rcon = RCON[round - 1];
      const afterRcon = substituted.map((b, idx) => b ^ rcon[idx]);

      gFunctionSteps.push({
        round,
        inputWord: inputWord.map(b => byteToHex(b)),
        rotWord: rotated.map(b => byteToHex(b)),
        subWord: substituted.map(b => byteToHex(b)),
        rcon: rcon.map(b => byteToHex(b)),
        afterRcon: afterRcon.map(b => byteToHex(b)),
        resultWord: null // will be filled below
      });

      temp = afterRcon;
      source = `g(W[${i - 1}]) XOR W[${i - 4}]`;
    }

    const newWord = words[i - 4].value.map((b, idx) => b ^ temp[idx]);

    // Fill resultWord in gFunctionSteps
    if (i % 4 === 0) {
      gFunctionSteps[gFunctionSteps.length - 1].resultWord = newWord.map(b => byteToHex(b));
    }

    words.push({
      index: i,
      value: [...newWord],
      source
    });
  }

  // Build round keys (RK0-RK10) from words
  const roundKeys = [];
  for (let rk = 0; rk <= 10; rk++) {
    const startIdx = rk * 4;
    const bytes = new Uint8Array(16);
    for (let w = 0; w < 4; w++) {
      for (let b = 0; b < 4; b++) {
        bytes[w * 4 + b] = words[startIdx + w].value[b];
      }
    }
    roundKeys.push({
      round: rk,
      label: `RK${rk}`,
      bytes: Array.from(bytes),
      matrix: bytesToState(bytes)
    });
  }

  // Initial key as state matrix
  const initialKeyBytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    initialKeyBytes[i] = keyBytes[i];
  }

  return {
    initialKeyMatrix: bytesToState(initialKeyBytes),
    words: words.map(w => ({
      ...w,
      value: w.value.map(b => byteToHex(b))
    })),
    gFunctionSteps,
    roundKeys
  };
}
