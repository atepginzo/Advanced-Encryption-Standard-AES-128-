// Matrix utilities for AES state operations
// AES state is a 4x4 matrix in column-major order:
// state[row][col] where bytes fill columns first:
// bytes[0]->s[0][0], bytes[1]->s[1][0], bytes[2]->s[2][0], bytes[3]->s[3][0]
// bytes[4]->s[0][1], bytes[5]->s[1][1], ...

// Convert 16-byte array to 4x4 state matrix (column-major)
export function bytesToState(bytes) {
  const state = Array.from({ length: 4 }, () => new Array(4));
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      state[row][col] = bytes[col * 4 + row];
    }
  }
  return state;
}

// Convert 4x4 state matrix back to 16-byte array (column-major)
export function stateToBytes(state) {
  const bytes = new Uint8Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      bytes[col * 4 + row] = state[row][col];
    }
  }
  return bytes;
}

// Deep copy a 4x4 state matrix
export function cloneState(state) {
  return state.map(row => [...row]);
}

// Check if two state matrices are equal
export function statesEqual(a, b) {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (a[r][c] !== b[r][c]) return false;
    }
  }
  return true;
}

// Generate a 4x4 boolean mask showing which bytes differ
export function getDiffMask(before, after) {
  const mask = Array.from({ length: 4 }, () => new Array(4).fill(false));
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      mask[r][c] = before[r][c] !== after[r][c];
    }
  }
  return mask;
}

// Convert state matrix to hex string (for display)
export function stateToHexString(state) {
  const bytes = stateToBytes(state);
  return Array.from(bytes)
    .map(b => b.toString(16).toUpperCase().padStart(2, '0'))
    .join('');
}
