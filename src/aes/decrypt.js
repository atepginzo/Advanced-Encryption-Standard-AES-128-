// AES-128 Decryption (single block)
// Uses the standard inverse cipher order:
// InvShiftRows -> InvSubBytes -> AddRoundKey -> InvMixColumns
import { invSubBytes, invShiftRows, invMixColumns, addRoundKey } from './transformations.js';
import { keyExpansion } from './keyExpansion.js';
import { bytesToState, stateToBytes } from '../utils/matrixUtils.js';

// Decrypt a single 128-bit block
// cipherBytes: Uint8Array(16), keyBytes: Uint8Array(16)
// Returns: Uint8Array(16) plaintext
export function decryptBlock(cipherBytes, keyBytes) {
  const { roundKeys } = keyExpansion(keyBytes);
  let state = bytesToState(cipherBytes);

  // Initial Decryption: AddRoundKey with RK10
  state = addRoundKey(state, roundKeys[10].matrix);

  // Rounds 9-1: InvShiftRows -> InvSubBytes -> AddRoundKey -> InvMixColumns
  for (let round = 9; round >= 1; round--) {
    state = invShiftRows(state);
    state = invSubBytes(state);
    state = addRoundKey(state, roundKeys[round].matrix);
    state = invMixColumns(state);
  }

  // Final Round: InvShiftRows -> InvSubBytes -> AddRoundKey with RK0 (no InvMixColumns)
  state = invShiftRows(state);
  state = invSubBytes(state);
  state = addRoundKey(state, roundKeys[0].matrix);

  return stateToBytes(state);
}
