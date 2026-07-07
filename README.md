# Rijndael Trace Lab

**Visual AES-128 State Matrix Simulator**

Aplikasi web edukatif untuk memvisualisasikan proses internal algoritma AES-128 (Advanced Encryption Standard) secara rinci. Dibuat untuk tugas individu mata kuliah Kriptografi.

## Fitur Utama

- Enkripsi dan dekripsi AES-128 (single block, mode ECB)
- Input dalam format teks (max 16 karakter) atau hex (32 digit)
- Visualisasi State Matrix 4x4 pada setiap tahap operasi
- Highlight byte yang berubah pada setiap transformasi
- Warna berbeda per operasi: SubBytes (biru), ShiftRows (ungu), MixColumns (amber), AddRoundKey (merah bata)
- Key Expansion lengkap: W[0]-W[43], g-function steps (RotWord, SubWord, Rcon), RK0-RK10
- Round trace untuk Initial Round, Round 1-9, dan Round 10 (final)
- Dekripsi dengan operasi invers: InvShiftRows, InvSubBytes, InvMixColumns
- Catatan GF(2^8) pada operasi MixColumns/InvMixColumns
- Test vector NIST (FIPS 197, Appendix B) built-in
- Data manual test untuk perhitungan tulis tangan
- Export trace JSON untuk dokumentasi
- Zero padding otomatis untuk input teks < 16 karakter
- Validasi input real-time
- UI responsif (desktop dan mobile)

## Stack Teknologi

- React 19
- Vite 8
- JavaScript (ES Modules)
- CSS vanilla (tanpa Tailwind)
- Vitest (unit testing)
- Tanpa backend, tanpa Redux, tanpa library kriptografi

## Cara Menjalankan

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Buka `http://localhost:5173` di browser.

### Build Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Jalankan Unit Test

```bash
npm test
```

## Deploy

### Vercel

1. Push ke GitHub repository.
2. Import project di [vercel.com](https://vercel.com).
3. Framework Preset: Vite.
4. Deploy otomatis.

### Netlify

1. Push ke GitHub repository.
2. Import project di [netlify.com](https://netlify.com).
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Deploy otomatis.

### GitHub Pages

1. Install: `npm install -D gh-pages`
2. Tambahkan di `package.json`:
   ```json
   "homepage": "https://<username>.github.io/rijndael-trace-lab",
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Set `base` di `vite.config.js`: `base: '/rijndael-trace-lab/'`
4. Jalankan: `npm run build && npm run deploy`

## Test Vector (NIST FIPS 197, Appendix B)

| Parameter | Nilai |
|-----------|-------|
| Plaintext | `00112233445566778899AABBCCDDEEFF` |
| Key | `000102030405060708090A0B0C0D0E0F` |
| Expected Ciphertext | `69C4E0D86A7B0430D8CDB78070B4C55A` |

## Catatan

- Seluruh implementasi AES dibuat secara manual tanpa menggunakan CryptoJS, Web Crypto API, atau library kriptografi lainnya.
- Aplikasi ini ditujukan untuk keperluan pembelajaran dan pemahaman algoritma, bukan untuk keamanan produksi.
- Mode operasi yang digunakan adalah ECB (Electronic Codebook) untuk single block tanpa chaining.
