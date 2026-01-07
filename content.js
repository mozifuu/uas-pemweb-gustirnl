// 21 pertemuan — ringkasan, tujuan, dan contoh kode/HTML untuk demo
// Semua konten statis (bukan database)

const MEETINGS = [
  {
    id: 1,
    title: "Pengenalan Web & Cara Kerja Web",
    goals: [
      "Memahami WWW, HTTP, client-server, dan peran browser",
      "Menjelaskan struktur dasar HTML (head, body)"
    ],
    summary: "Pengantar WWW, HTTP, server–client, dan struktur HTML. Browser menafsirkan HTML menjadi tampilan.",
    demo: {
      type: "html",
      code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Halo Web</title>
</head>
<body>
  <h1>Selamat datang di Web</h1>
  <p>Ini halaman HTML pertama.</p>
</body>
</html>`
    }
  },
  {
    id: 2,
    title: "Basic Tag HTML & Format Dokumen",
    goals: [
      "Menggunakan tag p, br, hr, h1–h6, pre, blockquote",
      "Memahami atribut align, width, size, color"
    ],
    summary: "Tag dasar untuk struktur dan format dokumen: paragraf, heading, garis, preformatted, blockquote.",
    demo: {
      type: "html",
      code: `<h1>Judul Besar</h1>
<p align="justify">Paragraf dengan rata kiri-kanan.</p>
<hr width="80%" size="3" color="blue" />
<blockquote>Kalimat yang menjorok ke dalam.</blockquote>
<pre>Baris ini tampil apa adanya.</pre>`
    }
  },
  {
    id: 3,
    title: "Format Teks & Karakter Khusus",
    goals: [
      "Menggunakan b, i, u, small, big, sub, sup, s",
      "Memahami HTML entities (&copy;, &lt;, &gt;, &amp;)"
    ],
    summary: "Memformat teks dan menggunakan karakter khusus untuk tampilan yang rapi dan aman.",
    demo: {
      type: "html",
      code: `<p><b>Tebal</b>, <i>Miring</i>, <u>Garis bawah</u></p>
<p>H<sub>2</sub>O dan X<sup>2</sup></p>
<p>&copy; 2026 &mdash; &lt;HTML&gt; &amp; CSS</p>`
    }
  },
  {
    id: 4,
    title: "Menampilkan Gambar, Suara, dan Video",
    goals: [
      "Menggunakan img, audio/video HTML5",
      "Memahami format media dan fallback"
    ],
    summary: "Menampilkan multimedia dengan tag HTML5 dan atribut kontrol.",
    demo: {
      type: "html",
      code: `<img src="assets/media/sample.jpg" alt="Contoh" width="320" />
<video width="360" controls>
  <source src="assets/media/sample.mp4" type="video/mp4" />
  Browser tidak mendukung video.
</video>`
    }
  },
  {
    id: 5,
    title: "Hyperlink (Relative, Absolute, Anchor, Email)",
    goals: [
      "Membuat navigasi antar halaman",
      "Menggunakan anchor dan mailto"
    ],
    summary: "Hyperlink untuk navigasi: relatif, absolut, anchor, dan email.",
    demo: {
      type: "html",
      code: `<a href="materi.html">Materi (relative)</a> |
<a href="https://example.com">Website (absolute)</a> |
<a href="#bagian">Ke Bagian</a> |
<a href="mailto:nama@kampus.ac.id">Email</a>

<h3 id="bagian">Bagian</h3>
<p>Ini adalah bagian anchor.</p>`
    }
  },
  {
    id: 6,
    title: "Bullet, Numbering, List & Definition List",
    goals: [
      "Menggunakan ol, ul, li, dl, dt, dd",
      "Membuat list multi-level"
    ],
    summary: "List terstruktur untuk konten: ordered, unordered, dan definition list.",
    demo: {
      type: "html",
      code: `<h4>Ordered List</h4>
<ol type="A">
  <li>Jakarta</li><li>Bandung</li><li>Surabaya</li>
</ol>
<h4>Unordered List</h4>
<ul type="square">
  <li>HTML</li><li>CSS</li><li>JavaScript</li>
</ul>
<h4>Definition List</h4>
<dl>
  <dt>Website</dt><dd>Laman informasi di internet.</dd>
</dl>`
    }
  },
  {
    id: 7,
    title: "Tabel (Baris, Kolom, Rowspan, Colspan)",
    goals: [
      "Membuat tabel data dengan th, tr, td",
      "Menggabungkan sel dengan rowspan/colspan"
    ],
    summary: "Tabel untuk data terstruktur dan layout sederhana.",
    demo: {
      type: "html",
      code: `<table border="1" cellpadding="6">
  <tr><th>Nama</th><th>Alamat</th><th colspan="2">Telepon</th></tr>
  <tr><td rowspan="2">Andi</td><td>Jakarta</td><td>021-123</td><td>0812-xxx</td></tr>
  <tr><td>Jakarta</td><td colspan="2">0813-yyy</td></tr>
</table>`
    }
  },
  {
    id: 8,
    title: "Layout dengan DIV & CSS (Class vs ID, Span vs Div)",
    goals: [
      "Membuat layout responsif dengan div",
      "Memahami perbedaan class, id, span, div"
    ],
    summary: "Div untuk layout modern, class/id untuk styling, span untuk inline.",
    demo: {
      type: "html",
      code: `<div id="header">Header</div>
<div class="row">
  <div class="col">Sidebar</div>
  <div class="col">Content</div>
</div>
<div id="footer">Footer</div>

<style>
.row { display: grid; grid-template-columns: 1fr 2fr; gap: 10px; }
#header, #footer { padding: 10px; background: #eee; }
.col { padding: 10px; border: 1px solid #ccc; }
</style>`
    }
  },
  {
    id: 9,
    title: "FRAME & FRAMESET (Konsep Lama, Referensi)",
    goals: [
      "Memahami konsep frameset historis",
      "Mengetahui alasan migrasi ke div/CSS"
    ],
    summary: "Frameset adalah teknik lama untuk membagi layar; kini digantikan oleh div/CSS.",
    demo: {
      type: "html",
      code: `<!-- Konsep historis (tidak digunakan di HTML5) -->
<!-- <frameset cols="25%,75%">
  <frame src="menu.html" />
  <frame src="konten.html" />
</frameset> -->
<p>Gunakan layout div/CSS modern untuk responsif.</p>`
    }
  },
  {
    id: 10,
    title: "IFRAME (Embed Konten Eksternal)",
    goals: [
      "Meng-embed halaman lain dengan iframe",
      "Memahami atribut sandbox, srcdoc"
    ],
    summary: "Iframe untuk menampilkan konten eksternal atau dokumen lain.",
    demo: {
      type: "html",
      code: `<iframe src="https://www.wikipedia.org" width="100%" height="300" title="Wikipedia"></iframe>
<iframe srcdoc="<h3>Konten dari srcdoc</h3><p>Inline HTML di iframe.</p>" width="100%" height="120"></iframe>`
    }
  },
  {
    id: 11,
    title: "Form Dasar (Input, Label, Button)",
    goals: [
      "Membuat form input sederhana",
      "Memahami atribut name, id, placeholder, required"
    ],
    summary: "Form untuk input data: text, number, email, select, checkbox, radio.",
    demo: {
      type: "html",
      code: `<form>
  <label>Nama: <input type="text" placeholder="Nama" required /></label><br />
  <label>Email: <input type="email" placeholder="email@contoh.com" required /></label><br />
  <label>Prodi:
    <select>
      <option>Teknik Informatika</option>
      <option>Sistem Informasi</option>
    </select>
  </label><br />
  <button type="submit">Kirim</button>
</form>`
    }
  },
  {
    id: 12,
    title: "CSS Dasar (Warna, Tipografi, Spasi)",
    goals: [
      "Mengatur warna, font, margin/padding",
      "Membuat komponen kartu sederhana"
    ],
    summary: "CSS untuk tampilan rapi dan konsisten.",
    demo: {
      type: "html",
      code: `<div class="card">
  <h3>Judul</h3>
  <p>Konten dengan tipografi dan spasi yang nyaman dibaca.</p>
</div>
<style>
.card { background:#fff; color:#111; padding:16px; border-radius:8px; max-width:360px; }
.card h3 { margin:0 0 8px 0; }
</style>`
    }
  },
  {
    id: 13,
    title: "CSS Layout (Grid & Flex Responsif)",
    goals: [
      "Menggunakan CSS Grid/Flex untuk layout",
      "Membuat layout responsif"
    ],
    summary: "Grid/Flex memudahkan layout responsif tanpa tabel.",
    demo: {
      type: "html",
      code: `<div class="grid">
  <div class="box">A</div><div class="box">B</div><div class="box">C</div>
</div>
<style>
.grid { display:grid; grid-template-columns: repeat(3,1fr); gap:10px; }
.box { background:#222; color:#eee; padding:20px; border-radius:8px; text-align:center; }
@media (max-width:600px){ .grid { grid-template-columns:1fr; } }
</style>`
    }
  },
  {
    id: 14,
    title: "JavaScript Dasar (Variabel, Tipe, Operator)",
    goals: [
      "Deklarasi variabel let/const",
      "Operasi aritmatika dan string"
    ],
    summary: "Dasar JS untuk logika di sisi klien.",
    demo: {
      type: "js",
      code: `let nama = "Gusti";
let umur = 20;
let pesan = "Halo, " + nama + " (umur " + umur + ")";
console.log(pesan);`
    }
  },
  {
    id: 15,
    title: "Dialog Box (alert, prompt, confirm) & Event onclick",
    goals: [
      "Menggunakan alert/prompt/confirm",
      "Menangani event onclick"
    ],
    summary: "Interaksi sederhana dengan pengguna menggunakan dialog dan event.",
    demo: {
      type: "html",
      code: `<button onclick="jalankan()">Mulai</button>
<script>
function jalankan(){
  alert("Selamat datang!");
  const nama = prompt("Masukkan nama:");
  const yakin = confirm("Simpan nama " + nama + "?");
  alert(yakin ? "Disimpan" : "Dibatalkan");
}
</script>`
    }
  },
  {
    id: 16,
    title: "Function & Return Value",
    goals: [
      "Mendefinisikan function",
      "Mengembalikan nilai dan memanggil function"
    ],
    summary: "Function membungkus proses agar reusable.",
    demo: {
      type: "js",
      code: `function product(a,b){ return a*b; }
console.log(product(4,3)); // 12`
    }
  },
  {
    id: 17,
    title: "Array & Looping",
    goals: [
      "Membuat array dan mengakses elemen",
      "Looping for/forEach"
    ],
    summary: "Array untuk kumpulan data; looping untuk iterasi.",
    demo: {
      type: "js",
      code: `const barang = ["Laptop","Headset","Mouse"];
barang.forEach((b,i)=>console.log((i+1)+". "+b));`
    }
  },
  {
    id: 18,
    title: "DOM Manipulation (getElementById, innerHTML)",
    goals: [
      "Mengambil elemen DOM",
      "Mengubah konten dan style"
    ],
    summary: "Manipulasi DOM untuk membuat halaman interaktif.",
    demo: {
      type: "html",
      code: `<h3 id="judul">Judul Awal</h3>
<button onclick="ubah()">Ubah Judul</button>
<script>
function ubah(){
  const el = document.getElementById("judul");
  el.innerHTML = "Judul Diubah";
  el.style.color = "tomato";
}
</script>`
    }
  },
  {
    id: 19,
    title: "Validasi Form & Feedback",
    goals: [
      "Validasi input sederhana",
      "Memberi feedback visual"
    ],
    summary: "Validasi memastikan data masuk sesuai harapan.",
    demo: {
      type: "html",
      code: `<input id="nilai" type="number" placeholder="0-100" />
<button onclick="cek()">Cek</button>
<p id="hasil"></p>
<script>
function cek(){
  const n = Number(document.getElementById("nilai").value);
  const h = document.getElementById("hasil");
  if(isNaN(n) || n<0 || n>100){ h.textContent="Nilai tidak valid"; h.style.color="red"; return; }
  h.textContent = n>=85 ? "A - Sangat Baik" : n>=70 ? "B - Baik" : n>=60 ? "C - Cukup" : "D - Tidak Lulus";
  h.style.color="white";
}
</script>`
    }
  },
  {
    id: 20,
    title: "Mini Project: Slip Gaji & Keranjang Belanja (Statis)",
    goals: [
      "Menyusun logika perhitungan sederhana",
      "Menampilkan ringkasan via alert/DOM"
    ],
    summary: "Contoh praktis: slip gaji dan ringkasan belanja tanpa database.",
    demo: {
      type: "js",
      code: `function slipGaji(nama,gol,hari,lembur){
  const gajiPokok = gol==="A"?5000000:gol==="B"?4000000:3000000;
  const tunjangan = 20000*hari;
  const bonus = lembur?150000:0;
  const subtotal = gajiPokok+tunjangan+bonus;
  const pajak = subtotal*0.10;
  const total = subtotal-pajak;
  alert("=== SLIP GAJI ===\\nNama: "+nama+"\\nGol: "+gol+"\\nTotal: "+total);
}
slipGaji("Gusti","A",7,true);`
    }
  },
  {
    id: 21,
    title: "Review, Responsif, Hosting & Publikasi",
    goals: [
      "Mereview materi inti",
      "Menyiapkan hosting dan publikasi"
    ],
    summary: "Penutup: review, cek responsif, dan langkah hosting.",
    demo: {
      type: "html",
      code: `<h3>Checklist Publikasi</h3>
<ul>
  <li>Semua pertemuan tampil dan dapat dinavigasi</li>
  <li>Responsif di mobile/desktop</li>
  <li>Hosting di subdomain/penyedia static hosting</li>
</ul>`
    }
  }
];