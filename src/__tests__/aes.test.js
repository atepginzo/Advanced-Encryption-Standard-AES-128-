// AES-128 Core Unit Tests
import { describe, it, expect } from 'vitest';
import { encryptBlock } from '../aes/encrypt.js';
import { decryptBlock } from '../aes/decrypt.js';
import { keyExpansion } from '../aes/keyExpansion.js';
import { gfMul, subBytes, invSubBytes, shiftRows, invShiftRows, mixColumns, invMixColumns } from '../aes/transformations.js';
import { hexToBytes, bytesToHex } from '../utils/byteUtils.js';
import { bytesToState, stateToBytes, statesEqual } from '../utils/matrixUtils.js';
import { buildEncryptionTrace, buildDecryptionTrace } from '../aes/traceBuilder.js';

// NIST FIPS 197 Appendix B test vector
const NIST_PT = '00112233445566778899AABBCCDDEEFF';
const NIST_KEY = '000102030405060708090A0B0C0D0E0F';
const NIST_CT = '69C4E0D86A7B0430D8CDB78070B4C55A';

describe('AES-128 Encryption', () => {
  it('should encrypt NIST test vector correctly', () => {
    const pt = hexToBytes(NIST_PT);
    const key = hexToBytes(NIST_KEY);
    const ct = encryptBlock(pt, key);
    expect(bytesToHex(ct)).toBe(NIST_CT);
  });
});

describe('AES-128 Decryption', () => {
  it('should decrypt NIST test vector correctly', () => {
    const ct = hexToBytes(NIST_CT);
    const key = hexToBytes(NIST_KEY);
    const pt = decryptBlock(ct, key);
    expect(bytesToHex(pt)).toBe(NIST_PT);
  });
});

describe('AES-128 Round-trip', () => {
  it('should return original plaintext after encrypt then decrypt', () => {
    const pt = hexToBytes(NIST_PT);
    const key = hexToBytes(NIST_KEY);
    const ct = encryptBlock(pt, key);
    const recovered = decryptBlock(ct, key);
    expect(bytesToHex(recovered)).toBe(NIST_PT);
  });

  it('should round-trip with arbitrary data', () => {
    const pt = hexToBytes('DEADBEEFCAFEBABE1234567890ABCDEF');
    const key = hexToBytes('0F1E2D3C4B5A69788796A5B4C3D2E1F0');
    const ct = encryptBlock(pt, key);
    const recovered = decryptBlock(ct, key);
    expect(bytesToHex(recovered)).toBe('DEADBEEFCAFEBABE1234567890ABCDEF');
  });
});

describe('GF(2^8) Multiplication', () => {
  it('gfMul(0x57, 0x13) should equal 0xFE', () => {
    expect(gfMul(0x57, 0x13)).toBe(0xFE);
  });

  it('gfMul with 0x01 should return the same value', () => {
    expect(gfMul(0xAB, 0x01)).toBe(0xAB);
  });

  it('gfMul with 0x00 should return 0', () => {
    expect(gfMul(0xAB, 0x00)).toBe(0x00);
  });
});

describe('State Matrix Conversions', () => {
  it('bytesToState then stateToBytes should preserve byte order', () => {
    const bytes = hexToBytes('00112233445566778899AABBCCDDEEFF');
    const state = bytesToState(bytes);
    const recovered = stateToBytes(state);
    expect(bytesToHex(recovered)).toBe('00112233445566778899AABBCCDDEEFF');
  });

  it('should store bytes in column-major order', () => {
    const bytes = hexToBytes('000102030405060708090A0B0C0D0E0F');
    const state = bytesToState(bytes);
    // Column 0: bytes[0-3] -> state[0][0], state[1][0], state[2][0], state[3][0]
    expect(state[0][0]).toBe(0x00);
    expect(state[1][0]).toBe(0x01);
    expect(state[2][0]).toBe(0x02);
    expect(state[3][0]).toBe(0x03);
    // Column 1: bytes[4-7]
    expect(state[0][1]).toBe(0x04);
    expect(state[1][1]).toBe(0x05);
  });
});

describe('Key Expansion', () => {
  it('should generate 44 words', () => {
    const key = hexToBytes(NIST_KEY);
    const result = keyExpansion(key);
    expect(result.words.length).toBe(44);
  });

  it('should generate 11 round keys (RK0-RK10)', () => {
    const key = hexToBytes(NIST_KEY);
    const result = keyExpansion(key);
    expect(result.roundKeys.length).toBe(11);
  });

  it('should have 10 g-function steps', () => {
    const key = hexToBytes(NIST_KEY);
    const result = keyExpansion(key);
    expect(result.gFunctionSteps.length).toBe(10);
  });

  it('RK0 should be the original key', () => {
    const key = hexToBytes(NIST_KEY);
    const result = keyExpansion(key);
    const rk0Bytes = result.roundKeys[0].bytes;
    for (let i = 0; i < 16; i++) {
      expect(rk0Bytes[i]).toBe(key[i]);
    }
  });
});

describe('SubBytes / InvSubBytes Inverse', () => {
  it('invSubBytes(subBytes(state)) should return original state', () => {
    const bytes = hexToBytes('00112233445566778899AABBCCDDEEFF');
    const state = bytesToState(bytes);
    const sub = subBytes(state);
    const inv = invSubBytes(sub);
    expect(statesEqual(state, inv)).toBe(true);
  });
});

describe('ShiftRows / InvShiftRows Inverse', () => {
  it('invShiftRows(shiftRows(state)) should return original state', () => {
    const bytes = hexToBytes('00112233445566778899AABBCCDDEEFF');
    const state = bytesToState(bytes);
    const shifted = shiftRows(state);
    const inv = invShiftRows(shifted);
    expect(statesEqual(state, inv)).toBe(true);
  });
});

describe('MixColumns / InvMixColumns Inverse', () => {
  it('invMixColumns(mixColumns(state)) should return original state', () => {
    const bytes = hexToBytes('00112233445566778899AABBCCDDEEFF');
    const state = bytesToState(bytes);
    const mixed = mixColumns(state);
    const inv = invMixColumns(mixed);
    expect(statesEqual(state, inv)).toBe(true);
  });
});

describe('Trace Builder', () => {
  it('encryption trace should produce correct output', () => {
    const pt = hexToBytes(NIST_PT);
    const key = hexToBytes(NIST_KEY);
    const trace = buildEncryptionTrace(pt, key);
    expect(trace.outputHex).toBe(NIST_CT);
    expect(trace.rounds.length).toBe(11); // initial + 10 rounds
  });

  it('decryption trace should produce correct output', () => {
    const ct = hexToBytes(NIST_CT);
    const key = hexToBytes(NIST_KEY);
    const trace = buildDecryptionTrace(ct, key);
    expect(trace.outputHex).toBe(NIST_PT);
    expect(trace.rounds.length).toBe(11);
  });
});
