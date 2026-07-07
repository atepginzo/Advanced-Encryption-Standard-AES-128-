// AES core transformations (pure functions, no mutation)
import { S_BOX, INV_S_BOX, MIX_COLUMNS_MATRIX, INV_MIX_COLUMNS_MATRIX } from '../data/aesConstants.js';
import { cloneState } from '../utils/matrixUtils.js';

// SubBytes: substitute each byte using the S-Box
export function subBytes(state) {
  const result = cloneState(state);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      result[r][c] = S_BOX[state[r][c]];
    }
  }
  return result;
}

// InvSubBytes: substitute each byte using the inverse S-Box
export function invSubBytes(state) {
  const result = cloneState(state);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      result[r][c] = INV_S_BOX[state[r][c]];
    }
  }
  return result;
}

// ShiftRows: shift rows 1-3 to the left by 1, 2, 3 positions
export function shiftRows(state) {
  const result = cloneState(state);
  // Row 0: no shift
  // Row 1: shift left by 1
  result[1] = [state[1][1], state[1][2], state[1][3], state[1][0]];
  // Row 2: shift left by 2
  result[2] = [state[2][2], state[2][3], state[2][0], state[2][1]];
  // Row 3: shift left by 3
  result[3] = [state[3][3], state[3][0], state[3][1], state[3][2]];
  return result;
}

// InvShiftRows: shift rows 1-3 to the right by 1, 2, 3 positions
export function invShiftRows(state) {
  const result = cloneState(state);
  // Row 0: no shift
  // Row 1: shift right by 1
  result[1] = [state[1][3], state[1][0], state[1][1], state[1][2]];
  // Row 2: shift right by 2
  result[2] = [state[2][2], state[2][3], state[2][0], state[2][1]];
  // Row 3: shift right by 3
  result[3] = [state[3][1], state[3][2], state[3][3], state[3][0]];
  return result;
}

// xtime: multiply by 2 in GF(2^8) with irreducible polynomial 0x11B
export function xtime(byte) {
  return ((byte << 1) ^ ((byte & 0x80) ? 0x1B : 0x00)) & 0xFF;
}

// Galois Field multiplication in GF(2^8)
// Uses peasant's algorithm (shift-and-add)
export function gfMul(a, b) {
  let result = 0;
  let temp = a;
  for (let i = 0; i < 8; i++) {
    if (b & 1) {
      result ^= temp;
    }
    temp = xtime(temp);
    b >>= 1;
  }
  return result & 0xFF;
}

// Mix a single column using the MixColumns matrix
export function mixSingleColumn(col) {
  const result = new Array(4);
  for (let r = 0; r < 4; r++) {
    result[r] = 0;
    for (let i = 0; i < 4; i++) {
      result[r] ^= gfMul(MIX_COLUMNS_MATRIX[r][i], col[i]);
    }
    result[r] &= 0xFF;
  }
  return result;
}

// Inverse mix a single column using the InvMixColumns matrix
export function invMixSingleColumn(col) {
  const result = new Array(4);
  for (let r = 0; r < 4; r++) {
    result[r] = 0;
    for (let i = 0; i < 4; i++) {
      result[r] ^= gfMul(INV_MIX_COLUMNS_MATRIX[r][i], col[i]);
    }
    result[r] &= 0xFF;
  }
  return result;
}

// MixColumns: apply MixColumns to all 4 columns
export function mixColumns(state) {
  const result = cloneState(state);
  for (let c = 0; c < 4; c++) {
    const col = [state[0][c], state[1][c], state[2][c], state[3][c]];
    const mixed = mixSingleColumn(col);
    for (let r = 0; r < 4; r++) {
      result[r][c] = mixed[r];
    }
  }
  return result;
}

// InvMixColumns: apply InvMixColumns to all 4 columns
export function invMixColumns(state) {
  const result = cloneState(state);
  for (let c = 0; c < 4; c++) {
    const col = [state[0][c], state[1][c], state[2][c], state[3][c]];
    const mixed = invMixSingleColumn(col);
    for (let r = 0; r < 4; r++) {
      result[r][c] = mixed[r];
    }
  }
  return result;
}

// AddRoundKey: XOR state with round key
export function addRoundKey(state, roundKeyState) {
  const result = cloneState(state);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      result[r][c] = state[r][c] ^ roundKeyState[r][c];
    }
  }
  return result;
}
