export default function AlgorithmNotes() {
  const notes = [
    'AES-128 menggunakan blok data berukuran 128-bit (16 byte). Setiap blok direpresentasikan sebagai State Matrix berukuran 4x4 byte.',
    'Key berukuran 128-bit (16 byte, 32 digit hex). Key diekspansi menjadi 11 round key melalui proses Key Expansion.',
    'Proses enkripsi terdiri dari 10 round utama ditambah 1 initial round (AddRoundKey dengan RK0). Total ada 11 kali AddRoundKey.',
    'State Matrix menggunakan format column-major: byte diisi per kolom, bukan per baris. Byte ke-0 berada di posisi [0][0], byte ke-1 di [1][0], byte ke-4 di [0][1], dan seterusnya.',
    'Round terakhir (round 10) tidak menggunakan operasi MixColumns. Hal ini karena MixColumns tidak menambah keamanan pada round terakhir.',
    'Aplikasi ini menggunakan mode ECB (Electronic Codebook) untuk single block. Tidak ada chaining antar blok dan tidak ada initialization vector (IV).',
    'Implementasi AES pada aplikasi ini dibuat manual tanpa library kriptografi eksternal, ditujukan untuk keperluan pembelajaran dan pemahaman algoritma.',
  ];

  return (
    <div className="panel">
      <div className="panel__title">
        <span className="panel__title-icon" style={{ background: 'var(--color-green-dark)' }}>N</span>
        Algorithm Notes
      </div>
      <div className="algorithm-notes">
        {notes.map((note, i) => (
          <div key={i} className="algorithm-notes__item">
            <div className="algorithm-notes__bullet" />
            <div>{note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
