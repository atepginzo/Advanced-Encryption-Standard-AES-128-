// Input validation for AES operations

const HEX_REGEX = /^[0-9A-Fa-f]*$/;

// Validate hex input with expected character length
export function validateHexInput(hex, expectedLength = 32) {
  if (!hex || hex.trim() === '') {
    return { valid: false, error: 'Input tidak boleh kosong.', normalized: '' };
  }

  const normalized = hex.replace(/\s/g, '').toUpperCase();

  if (!HEX_REGEX.test(normalized)) {
    return { valid: false, error: 'Input mengandung karakter non-hex. Hanya 0-9 dan A-F yang diizinkan.', normalized };
  }

  if (normalized.length < expectedLength) {
    return { valid: false, error: `Input terlalu pendek: ${normalized.length} karakter (butuh ${expectedLength}).`, normalized };
  }

  if (normalized.length > expectedLength) {
    return { valid: false, error: `Input terlalu panjang: ${normalized.length} karakter (butuh ${expectedLength}).`, normalized };
  }

  return { valid: true, error: null, normalized };
}

// Validate text input (max 16 characters for single block)
export function validateTextInput(text) {
  if (!text || text.length === 0) {
    return { valid: false, error: 'Input tidak boleh kosong.', paddedBytes: null, paddingInfo: null };
  }

  if (text.length > 16) {
    return {
      valid: false,
      error: `Input terlalu panjang: ${text.length} karakter (maksimal 16 untuk single block).`,
      paddedBytes: null,
      paddingInfo: null
    };
  }

  // Build padded bytes
  const bytes = new Uint8Array(16);
  for (let i = 0; i < text.length; i++) {
    bytes[i] = text.charCodeAt(i) & 0xFF;
  }

  const paddingCount = 16 - text.length;
  const paddingInfo = paddingCount > 0
    ? `${paddingCount} byte zero padding ditambahkan (posisi ${text.length}-15).`
    : null;

  return { valid: true, error: null, paddedBytes: bytes, paddingInfo };
}

// Validate AES-128 key (must be exactly 32 hex characters)
export function validateKey(hex) {
  if (!hex || hex.trim() === '') {
    return { valid: false, error: 'Key tidak boleh kosong.' };
  }

  const normalized = hex.replace(/\s/g, '').toUpperCase();

  if (!HEX_REGEX.test(normalized)) {
    return { valid: false, error: 'Key mengandung karakter non-hex. Hanya 0-9 dan A-F yang diizinkan.' };
  }

  if (normalized.length < 32) {
    return { valid: false, error: `Key terlalu pendek: ${normalized.length} karakter (butuh 32 hex = 128 bit).` };
  }

  if (normalized.length > 32) {
    return { valid: false, error: `Key terlalu panjang: ${normalized.length} karakter (butuh 32 hex = 128 bit).` };
  }

  return { valid: true, error: null, normalized };
}
