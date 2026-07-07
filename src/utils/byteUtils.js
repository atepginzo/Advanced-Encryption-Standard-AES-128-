// Byte conversion utilities for AES operations

// Convert hex string to byte array
export function hexToBytes(hex) {
  const normalized = hex.replace(/\s/g, '').toUpperCase();
  const bytes = new Uint8Array(normalized.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(normalized.substring(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

// Convert byte array to uppercase hex string
export function bytesToHex(bytes) {
  return Array.from(bytes)
    .map(b => b.toString(16).toUpperCase().padStart(2, '0'))
    .join('');
}

// Convert text to 16-byte array with zero padding
export function textToBytes(text) {
  const bytes = new Uint8Array(16);
  for (let i = 0; i < Math.min(text.length, 16); i++) {
    bytes[i] = text.charCodeAt(i) & 0xFF;
  }
  return bytes;
}

// Convert byte array to text (only printable ASCII)
export function bytesToText(bytes) {
  let result = '';
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] >= 0x20 && bytes[i] <= 0x7E) {
      result += String.fromCharCode(bytes[i]);
    } else if (bytes[i] === 0x00) {
      // stop at null padding
      break;
    } else {
      result += '.';
    }
  }
  return result;
}

// Normalize hex string: uppercase, no spaces
export function normalizeHex(hex) {
  return hex.replace(/\s/g, '').toUpperCase();
}

// XOR two byte arrays of equal length
export function xorBytes(a, b) {
  const result = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i++) {
    result[i] = a[i] ^ b[i];
  }
  return result;
}

// Format a single byte as 2-digit uppercase hex
export function byteToHex(b) {
  return (b & 0xFF).toString(16).toUpperCase().padStart(2, '0');
}

// Format a word (4 bytes) as hex string
export function wordToHex(word) {
  return word.map(b => byteToHex(b)).join('');
}
