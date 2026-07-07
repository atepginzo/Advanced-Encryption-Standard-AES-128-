// AES-128 Encryption (single block)
import { subBytes, shiftRows, mixColumns, addRoundKey } from './transformations.js';
import { keyExpansion } from './keyExpansion.js';
import { bytesToState, stateToBytes } from '../utils/matrixUtils.js';

// Encrypt a single 128-bit block
// plainBytes: Uint8Array(16), keyBytes: Uint8Array(16)
// Returns: Uint8Array(16) ciphertext
export function encryptBlock(plainBytes, keyBytes) {
  const { roundKeys } = keyExpansion(keyBytes);
  let state = bytesToState(plainBytes);

  // Initial Round: AddRoundKey with RK0
  state = addRoundKey(state, roundKeys[0].matrix);

  // Rounds 1-9: SubBytes -> ShiftRows -> MixColumns -> AddRoundKey
  for (let round = 1; round <= 9; round++) {
    state = subBytes(state);
    state = shiftRows(state);
    state = mixColumns(state);
    state = addRoundKey(state, roundKeys[round].matrix);
  }

  // Round 10 (Final): SubBytes -> ShiftRows -> AddRoundKey (no MixColumns)
  state = subBytes(state);
  state = shiftRows(state);
  state = addRoundKey(state, roundKeys[10].matrix);

  return stateToBytes(state);
}
