// Trace Builder: records every intermediate state for visualization
import { subBytes, invSubBytes, shiftRows, invShiftRows, mixColumns, invMixColumns, addRoundKey } from './transformations.js';
import { keyExpansion } from './keyExpansion.js';
import { bytesToState, stateToBytes, cloneState } from '../utils/matrixUtils.js';
import { bytesToHex } from '../utils/byteUtils.js';

// Build encryption trace with all intermediate states
export function buildEncryptionTrace(plainBytes, keyBytes) {
  const keyExp = keyExpansion(keyBytes);
  const { roundKeys } = keyExp;
  const rounds = [];

  let state = bytesToState(plainBytes);

  // Initial Round: AddRoundKey with RK0
  const initialBefore = cloneState(state);
  state = addRoundKey(state, roundKeys[0].matrix);
  rounds.push({
    round: 0,
    title: 'Initial Round',
    steps: [{
      operation: 'AddRoundKey',
      before: initialBefore,
      roundKey: cloneState(roundKeys[0].matrix),
      after: cloneState(state),
      explanation: 'State awal di-XOR dengan Round Key 0 (kunci asli).'
    }]
  });

  // Rounds 1-9
  for (let round = 1; round <= 9; round++) {
    const steps = [];

    // SubBytes
    let before = cloneState(state);
    state = subBytes(state);
    steps.push({
      operation: 'SubBytes',
      before,
      after: cloneState(state),
      explanation: 'Setiap byte disubstitusi menggunakan S-Box.'
    });

    // ShiftRows
    before = cloneState(state);
    state = shiftRows(state);
    steps.push({
      operation: 'ShiftRows',
      before,
      after: cloneState(state),
      explanation: 'Baris 1 digeser 1 posisi, baris 2 digeser 2 posisi, baris 3 digeser 3 posisi ke kiri.'
    });

    // MixColumns
    before = cloneState(state);
    state = mixColumns(state);
    steps.push({
      operation: 'MixColumns',
      before,
      after: cloneState(state),
      explanation: 'Setiap kolom dikalikan dengan matriks MixColumns di GF(2^8).'
    });

    // AddRoundKey
    before = cloneState(state);
    state = addRoundKey(state, roundKeys[round].matrix);
    steps.push({
      operation: 'AddRoundKey',
      before,
      roundKey: cloneState(roundKeys[round].matrix),
      after: cloneState(state),
      explanation: `State di-XOR dengan Round Key ${round}.`
    });

    rounds.push({
      round,
      title: `Round ${round}`,
      steps
    });
  }

  // Round 10 (Final): no MixColumns
  const finalSteps = [];

  let before10 = cloneState(state);
  state = subBytes(state);
  finalSteps.push({
    operation: 'SubBytes',
    before: before10,
    after: cloneState(state),
    explanation: 'Setiap byte disubstitusi menggunakan S-Box.'
  });

  before10 = cloneState(state);
  state = shiftRows(state);
  finalSteps.push({
    operation: 'ShiftRows',
    before: before10,
    after: cloneState(state),
    explanation: 'Baris 1-3 digeser ke kiri. Round 10 tidak menggunakan MixColumns.'
  });

  before10 = cloneState(state);
  state = addRoundKey(state, roundKeys[10].matrix);
  finalSteps.push({
    operation: 'AddRoundKey',
    before: before10,
    roundKey: cloneState(roundKeys[10].matrix),
    after: cloneState(state),
    explanation: 'State di-XOR dengan Round Key 10 (final round key).'
  });

  rounds.push({
    round: 10,
    title: 'Round 10 (Final)',
    steps: finalSteps
  });

  return {
    mode: 'encrypt',
    inputHex: bytesToHex(plainBytes),
    keyHex: bytesToHex(keyBytes),
    outputHex: bytesToHex(stateToBytes(state)),
    keyExpansion: keyExp,
    rounds
  };
}

// Build decryption trace with all intermediate states
// Decryption order: InvShiftRows -> InvSubBytes -> AddRoundKey -> InvMixColumns
export function buildDecryptionTrace(cipherBytes, keyBytes) {
  const keyExp = keyExpansion(keyBytes);
  const { roundKeys } = keyExp;
  const rounds = [];

  let state = bytesToState(cipherBytes);

  // Initial Decryption: AddRoundKey with RK10
  const initialBefore = cloneState(state);
  state = addRoundKey(state, roundKeys[10].matrix);
  rounds.push({
    round: 0,
    title: 'Initial Round (Dekripsi)',
    steps: [{
      operation: 'AddRoundKey',
      before: initialBefore,
      roundKey: cloneState(roundKeys[10].matrix),
      after: cloneState(state),
      explanation: 'State awal (ciphertext) di-XOR dengan Round Key 10.'
    }]
  });

  // Rounds 9-1: InvShiftRows -> InvSubBytes -> AddRoundKey -> InvMixColumns
  for (let round = 9; round >= 1; round--) {
    const steps = [];

    // InvShiftRows
    let before = cloneState(state);
    state = invShiftRows(state);
    steps.push({
      operation: 'InvShiftRows',
      before,
      after: cloneState(state),
      explanation: 'Baris 1 digeser 1 posisi, baris 2 digeser 2 posisi, baris 3 digeser 3 posisi ke kanan (kebalikan ShiftRows).'
    });

    // InvSubBytes
    before = cloneState(state);
    state = invSubBytes(state);
    steps.push({
      operation: 'InvSubBytes',
      before,
      after: cloneState(state),
      explanation: 'Setiap byte disubstitusi menggunakan Inverse S-Box.'
    });

    // AddRoundKey
    before = cloneState(state);
    state = addRoundKey(state, roundKeys[round].matrix);
    steps.push({
      operation: 'AddRoundKey',
      before,
      roundKey: cloneState(roundKeys[round].matrix),
      after: cloneState(state),
      explanation: `State di-XOR dengan Round Key ${round}.`
    });

    // InvMixColumns
    before = cloneState(state);
    state = invMixColumns(state);
    steps.push({
      operation: 'InvMixColumns',
      before,
      after: cloneState(state),
      explanation: 'Setiap kolom dikalikan dengan matriks InvMixColumns di GF(2^8).'
    });

    rounds.push({
      round: 10 - round,
      title: `Round ${10 - round} (Dekripsi Round Key ${round})`,
      steps
    });
  }

  // Final Round: InvShiftRows -> InvSubBytes -> AddRoundKey with RK0 (no InvMixColumns)
  const finalSteps = [];

  let beforeFinal = cloneState(state);
  state = invShiftRows(state);
  finalSteps.push({
    operation: 'InvShiftRows',
    before: beforeFinal,
    after: cloneState(state),
    explanation: 'Baris 1-3 digeser ke kanan. Final round tidak menggunakan InvMixColumns.'
  });

  beforeFinal = cloneState(state);
  state = invSubBytes(state);
  finalSteps.push({
    operation: 'InvSubBytes',
    before: beforeFinal,
    after: cloneState(state),
    explanation: 'Setiap byte disubstitusi menggunakan Inverse S-Box.'
  });

  beforeFinal = cloneState(state);
  state = addRoundKey(state, roundKeys[0].matrix);
  finalSteps.push({
    operation: 'AddRoundKey',
    before: beforeFinal,
    roundKey: cloneState(roundKeys[0].matrix),
    after: cloneState(state),
    explanation: 'State di-XOR dengan Round Key 0 (kunci asli). Hasil akhir adalah plaintext.'
  });

  rounds.push({
    round: 10,
    title: 'Round 10 (Final Dekripsi, Round Key 0)',
    steps: finalSteps
  });

  return {
    mode: 'decrypt',
    inputHex: bytesToHex(cipherBytes),
    keyHex: bytesToHex(keyBytes),
    outputHex: bytesToHex(stateToBytes(state)),
    keyExpansion: keyExp,
    rounds
  };
}

// Export trace data as downloadable JSON
export function exportTraceJSON(traceData) {
  const jsonStr = JSON.stringify(traceData, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  a.href = url;
  a.download = `aes-trace-${traceData.mode}-${timestamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
