/* Web Kelas — Full Client-Side Application (LocalStorage Persisted) */
(() => {
  const STORAGE_KEY = "webkelas_portal_v1";
  const PERSONAL_PR_KEY = "webkelas_my_pr_done_v1";
  const THEME_KEY = "webkelas_theme_v1";
  const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const JS_DAY_MAP = { 1: "Senin", 2: "Selasa", 3: "Rabu", 4: "Kamis", 5: "Jumat", 6: "Sabtu" };
  const MSJ_ITEMS = [
    { key: "sholat", label: "Sholat / Doa" },
    { key: "tilawah", label: "Tilawah / Renungan" },
    { key: "dhuha", label: "Dhuha / Pagi" },
    { key: "kebaikan", label: "Kebaikan" },
    { key: "refleksi", label: "Jurnal Refleksi" }
  ];

  const todayISO = () => {
    const d = new Date();
    const off = d.getTimezoneOffset();
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
  };

  const addDaysISO = (delta) => {
    const d = new Date();
    d.setDate(d.getDate() + delta);
    const off = d.getTimezoneOffset();
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
  };

  const formatDateID = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  };

  const formatRupiah = (n) => "Rp" + (Number(n) || 0).toLocaleString("id-ID");

  const escapeHTML = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const uid = (prefix = "id") => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  function defaultData() {
    const today = todayISO();
    return {
      profile: {
        name: "XII MIPA 1",
        initials: "M1",
        year: "TA 2026/2027",
        school: "SMA Nusantara",
        homeroom: "Bu Ratna Wulandari, S.Pd.",
        motto: "Belajar bareng, bertumbuh bareng, pulang bawa cerita baik.",
        bannerUrl: "assets/banner.jpg",
        bannerPos: "center",
        announcement: "Pengumpulan foto & ukuran jaket angkatan ditutup hari Jumat ini. Cek tab Dana Khusus untuk rincian terbaru!"
      },
      pins: {
        pengurus: "2026",
        wali: "1234"
      },
      students: [
        { id: "s1", no: 1, name: "Alya Putri Rahmadani", role: "Ketua Kelas" },
        { id: "s2", no: 2, name: "Bima Pratama Wijaya", role: "Wakil Ketua" },
        { id: "s3", no: 3, name: "Citra Dewi Lestari", role: "Sekretaris" },
        { id: "s4", no: 4, name: "Dimas Arya Saputra", role: "Bendahara" },
        { id: "s5", no: 5, name: "Eka Nur Hidayati", role: "Siswa" },
        { id: "s6", no: 6, name: "Fajar Ramadhan", role: "Sie Kebersihan" },
        { id: "s7", no: 7, name: "Gita Savitri Ananda", role: "Siswa" },
        { id: "s8", no: 8, name: "Hafizh Alfarizi", role: "Siswa" },
        { id: "s9", no: 9, name: "Intan Permata Sari", role: "Siswa" },
        { id: "s10", no: 10, name: "Jihan Khairunnisa", role: "Siswa" },
        { id: "s11", no: 11, name: "Kevin Sanjaya Putra", role: "Siswa" },
        { id: "s12", no: 12, name: "Laila Azzahra", role: "Siswa" }
      ],
      attendanceCategories: [
        { id: "hadir", label: "Hadir", tone: "success" },
        { id: "telat", label: "Telat", tone: "warning" },
        { id: "sakit", label: "Sakit", tone: "info" },
        { id: "izin", label: "Izin", tone: "violet" },
        { id: "dispen", label: "Dispen", tone: "accent" },
        { id: "alpa", label: "Alpa", tone: "danger" }
      ],
      msjCategories: [
        { id: "lengkap", label: "Lengkap", tone: "success" },
        { id: "sebagian", label: "Sebagian", tone: "warning" },
        { id: "halangan", label: "Halangan", tone: "info" },
        { id: "izin", label: "Izin", tone: "violet" },
        { id: "belum", label: "Belum Isi", tone: "danger" }
      ],
      attendance: {
        [today]: {
          s1: { status: "hadir", note: "" },
          s2: { status: "hadir", note: "" },
          s3: { status: "hadir", note: "" },
          s4: { status: "telat", note: "Ban bocor (10 menit)" },
          s5: { status: "hadir", note: "" },
          s6: { status: "sakit", note: "Surat dokter menyusul" },
          s7: { status: "hadir", note: "" },
          s8: { status: "dispen", note: "Lomba debat sekolah" },
          s9: { status: "hadir", note: "" },
          s10: { status: "izin", note: "Urusan keluarga" },
          s11: { status: "hadir", note: "" },
          s12: { status: "hadir", note: "" }
        }
      },
      msj: {
        [today]: {
          s1: { status: "lengkap", note: "Konsisten 7 hari", checks: { sholat: true, tilawah: true, dhuha: true, kebaikan: true, refleksi: true } },
          s2: { status: "lengkap", note: "", checks: { sholat: true, tilawah: true, dhuha: true, kebaikan: true, refleksi: true } },
          s3: { status: "sebagian", note: "Refleksi menyusul malam", checks: { sholat: true, tilawah: true, dhuha: false, kebaikan: true, refleksi: false } },
          s4: { status: "lengkap", note: "", checks: { sholat: true, tilawah: true, dhuha: true, kebaikan: true, refleksi: true } },
          s5: { status: "halangan", note: "Dzikir & refleksi tetap diisi", checks: { sholat: false, tilawah: false, dhuha: false, kebaikan: true, refleksi: true } },
          s6: { status: "izin", note: "Sakit demam", checks: { sholat: true, tilawah: false, dhuha: false, kebaikan: false, refleksi: false } },
          s7: { status: "lengkap", note: "", checks: { sholat: true, tilawah: true, dhuha: true, kebaikan: true, refleksi: true } },
          s8: { status: "sebagian", note: "Tilawah 1 halaman", checks: { sholat: true, tilawah: true, dhuha: false, kebaikan: false, refleksi: true } },
          s9: { status: "lengkap", note: "", checks: { sholat: true, tilawah: true, dhuha: true, kebaikan: true, refleksi: true } },
          s10: { status: "belum", note: "Belum kumpul buku MSJ", checks: { sholat: false, tilawah: false, dhuha: false, kebaikan: false, refleksi: false } },
          s11: { status: "sebagian", note: "", checks: { sholat: true, tilawah: false, dhuha: true, kebaikan: true, refleksi: false } },
          s12: { status: "lengkap", note: "", checks: { sholat: true, tilawah: true, dhuha: true, kebaikan: true, refleksi: true } }
        }
      },
      homework: [
        {
          id: "pr1",
          subject: "Matematika Peminatan",
          title: "Latihan Integral Tentu No. 1–10",
          description: "Kerjakan di buku latihan lengkap dengan grafik daerah arsiran. Kumpulkan di meja Bu Ratna.",
          dueDate: addDaysISO(2),
          priority: "tinggi",
          status: "aktif",
          createdBy: "Sekretaris"
        },
        {
          id: "pr2",
          subject: "Bahasa Inggris",
          title: "Analytical Exposition Draft",
          description: "Tulis minimal 350 kata bertema literasi digital siswa. Boleh diketik atau tulis tangan rapi.",
          dueDate: addDaysISO(4),
          priority: "sedang",
          status: "aktif",
          createdBy: "Sekretaris"
        },
        {
          id: "pr3",
          subject: "Kimia",
          title: "Laporan Praktikum Titrasi Asam Basa",
          description: "Lampirkan data pengamatan kelompok, perhitungan molaritas, dan kesimpulan.",
          dueDate: addDaysISO(5),
          priority: "tinggi",
          status: "aktif",
          createdBy: "Ketua Kelas"
        },
        {
          id: "pr4",
          subject: "Sejarah Indonesia",
          title: "Resume Masa Reformasi 1998",
          description: "Poin utama penyebab, tokoh penting, dan dampak terhadap pendidikan.",
          dueDate: addDaysISO(-1),
          priority: "rendah",
          status: "selesai",
          createdBy: "Sekretaris"
        }
      ],
      schedule: {
        Senin: [
          { id: "m1", time: "07:00–08:30", subject: "Upacara & Matematika Wajib", teacher: "Pak Hendra", room: "R. XII-1" },
          { id: "m2", time: "08:30–10:00", subject: "Fisika", teacher: "Bu Sinta", room: "Lab Fisika" },
          { id: "m3", time: "10:15–11:45", subject: "Bahasa Indonesia", teacher: "Bu Maya", room: "R. XII-1" },
          { id: "m4", time: "12:30–14:00", subject: "PAI & Budi Pekerti", teacher: "Pak Fauzi", room: "R. XII-1" }
        ],
        Selasa: [
          { id: "m5", time: "07:00–08:30", subject: "Kimia", teacher: "Bu Dewi", room: "Lab Kimia" },
          { id: "m6", time: "08:30–10:00", subject: "Matematika Peminatan", teacher: "Bu Ratna", room: "R. XII-1" },
          { id: "m7", time: "10:15–11:45", subject: "Bahasa Inggris", teacher: "Mr. Bagus", room: "R. XII-1" },
          { id: "m8", time: "12:30–14:00", subject: "PKn", teacher: "Pak Wahyu", room: "R. XII-1" }
        ],
        Rabu: [
          { id: "m9", time: "07:00–08:30", subject: "Biologi", teacher: "Bu Nadia", room: "Lab Biologi" },
          { id: "m10", time: "08:30–10:00", subject: "PJOK", teacher: "Pak Dani", room: "Lapangan" },
          { id: "m11", time: "10:15–11:45", subject: "Sejarah Indonesia", teacher: "Bu Rini", room: "R. XII-1" },
          { id: "m12", time: "12:30–14:00", subject: "Seni Budaya", teacher: "Pak Rudi", room: "R. Seni" }
        ],
        Kamis: [
          { id: "m13", time: "07:00–08:30", subject: "Matematika Peminatan", teacher: "Bu Ratna", room: "R. XII-1" },
          { id: "m14", time: "08:30–10:00", subject: "Fisika", teacher: "Bu Sinta", room: "R. XII-1" },
          { id: "m15", time: "10:15–11:45", subject: "Informatika", teacher: "Pak Arif", room: "Lab Komputer" },
          { id: "m16", time: "12:30–14:00", subject: "Bahasa Jawa / Mulok", teacher: "Bu Tri", room: "R. XII-1" }
        ],
        Jumat: [
          { id: "m17", time: "07:00–08:00", subject: "Kajian Pagi & MSJ Bersama", teacher: "Bu Ratna & Rohis", room: "R. XII-1" },
          { id: "m18", time: "08:00–09:30", subject: "Kimia", teacher: "Bu Dewi", room: "R. XII-1" },
          { id: "m19", time: "09:45–11:15", subject: "Bahasa Inggris Lanjut", teacher: "Mr. Bagus", room: "R. XII-1" }
        ],
        Sabtu: []
      },
      funds: [
        {
          id: "f1",
          name: "Jaket Angkatan XII",
          description: "Pengumpulan dana khusus pembuatan jaket varsity kelas (bukan kas rutin). Target 12 pcs awal.",
          target: 2400000,
          perStudent: 200000,
          deadline: addDaysISO(20),
          status: "aktif",
          transactions: [
            { id: "t1", date: addDaysISO(-6), type: "masuk", amount: 800000, purpose: "DP tahap 1 dari 4 siswa (Alya, Bima, Citra, Dimas)", party: "Transfer BCA", method: "Transfer" },
            { id: "t2", date: addDaysISO(-3), type: "masuk", amount: 600000, purpose: "Pelunasan sementara 3 siswa (Eka, Gita, Laila)", party: "Tunai Bendahara", method: "Tunai" },
            { id: "t3", date: addDaysISO(-2), type: "keluar", amount: 750000, purpose: "DP produksi & sample bordir logo kelas", party: "Konveksi Karya Mandiri", method: "Transfer" }
          ],
          paidStudents: ["s1", "s2", "s3", "s4", "s5", "s7", "s12"]
        },
        {
          id: "f2",
          name: "Buka Bersama & Acara Kelas",
          description: "Patungan konsumsi, dekorasi sederhana, dan dokumentasi untuk acara kebersamaan kelas.",
          target: 900000,
          perStudent: 75000,
          deadline: addDaysISO(12),
          status: "aktif",
          transactions: [
            { id: "t4", date: addDaysISO(-4), type: "masuk", amount: 600000, purpose: "Iuran acara 8 siswa gelombang pertama", party: "QRIS & Tunai", method: "QRIS" },
            { id: "t5", date: addDaysISO(-1), type: "keluar", amount: 185000, purpose: "DP booking tempat & lampu hias", party: "Kedai Kopi Taman", method: "Transfer" }
          ],
          paidStudents: ["s1", "s3", "s4", "s5", "s7", "s9", "s10", "s12"]
        },
        {
          id: "f3",
          name: "Kado & Apresiasi Wali Kelas",
          description: "Patungan sukarela untuk kejutan dan kenang-kenangan akhir semester Bu Ratna.",
          target: 500000,
          perStudent: 40000,
          deadline: addDaysISO(30),
          status: "aktif",
          transactions: [
            { id: "t6", date: addDaysISO(-5), type: "masuk", amount: 320000, purpose: "Sumbangan awal 8 siswa", party: "Tunai", method: "Tunai" },
            { id: "t7", date: addDaysISO(-1), type: "keluar", amount: 120000, purpose: "Pembelian bingkai foto & kertas kado", party: "Toko Buku Sentosa", method: "Tunai" }
          ],
          paidStudents: ["s1", "s2", "s3", "s4", "s6", "s8", "s9", "s11"]
        }
      ],
      piket: {
        Senin: [
          { studentId: "s1", task: "Menyapu" },
          { studentId: "s2", task: "Hapus papan" },
          { studentId: "s3", task: "Rapikan meja" }
        ],
        Selasa: [
          { studentId: "s4", task: "Menyapu" },
          { studentId: "s5", task: "Mengepel" },
          { studentId: "s6", task: "Buang sampah" }
        ],
        Rabu: [
          { studentId: "s7", task: "Menyapu" },
          { studentId: "s8", task: "Hapus papan" }
        ],
        Kamis: [
          { studentId: "s9", task: "Menyapu" },
          { studentId: "s10", task: "Rapikan meja" }
        ],
        Jumat: [
          { studentId: "s11", task: "Mengepel" },
          { studentId: "s12", task: "Buang sampah" }
        ],
        Sabtu: []
      },
      piketAbsences: [
        { id: "pa1", date: addDaysISO(-2), day: "Senin", studentId: "s2", reason: "Izin pulang awal karena jadwal les", replacement: "Bantu piket hari Kamis" },
        { id: "pa2", date: today, day: JS_DAY_MAP[new Date().getDay()] || "Rabu", studentId: "s6", reason: "Sakit demam (sudah konfirmasi wali kelas)", replacement: "Digantikan sementara Fajar/Alya" }
      ],
      memories: [
        {
          id: "mem1",
          url: "assets/memory-studytour.jpg",
          caption: "Kunjungan Kampus & Foto Bareng di Taman",
          album: "Study Tour",
          date: addDaysISO(-45),
          location: "Kampus Negeri",
          note: "Pagi cerah, semua semangat keliling fakultas sampai lupa waktu."
        },
        {
          id: "mem2",
          url: "assets/memory-classmeeting.jpg",
          caption: "Juara Class Meeting — Piala Pertama Kita!",
          album: "Class Meeting",
          date: addDaysISO(-30),
          location: "Lapangan Sekolah",
          note: "Suara serak karena teriak dukung tim futsal sampai final."
        },
        {
          id: "mem3",
          url: "assets/memory-bukber.jpg",
          caption: "Makan Bareng & Cerita Malam Kelas",
          album: "Acara Kelas",
          date: addDaysISO(-18),
          location: "Taman Kedai",
          note: "Meja panjang penuh canda tawa, es teh, dan gorengan hangat."
        },
        {
          id: "mem4",
          url: "assets/memory-belajar.jpg",
          caption: "Diskusi Kelompok Menjelang Ujian",
          album: "Keseharian",
          date: addDaysISO(-7),
          location: "Ruang XII MIPA 1",
          note: "Cahaya sore di kelas jadi saksi perjuangan ngerjain laporan kimia."
        }
      ]
    };
  }

  // State
  let data = loadData();
  let personalPrDone = loadJSON(PERSONAL_PR_KEY, {});
  let role = null; // null | "pengurus" | "wali"
  let currentView = "beranda";
  let absenTab = "kelas"; // "kelas" | "msj" | "rekap"
  let absenDate = todayISO();
  let absenSearch = "";
  let absenFilter = "semua";
  let prFilterStatus = "semua";
  let prSearch = "";
  let selectedFundId = data.funds[0]?.id || "all";
  let memoryAlbum = "Semua";
  let lightboxIndex = -1;
  let piketDate = todayISO();

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function loadData() {
    const saved = loadJSON(STORAGE_KEY, null);
    if (!saved || !saved.profile || !Array.isArray(saved.students)) {
      const def = defaultData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(def));
      return def;
    }
    return saved;
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      toast("Penyimpanan penuh! Gunakan URL gambar atau foto lebih kecil.");
    }
    updateBadges();
  }

  function isEditor() {
    return role === "pengurus" || role === "wali";
  }

  function isWali() {
    return role === "wali";
  }

  function toast(msg) {
    const box = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function studentById(id) {
    return data.students.find((s) => s.id === id) || { id, name: "(Terhapus)", no: "-" };
  }

  function catObj(list, id) {
    return list.find((c) => c.id === id) || { id, label: id, tone: "neutral" };
  }

  function fundTotals(fund) {
    const masuk = (fund.transactions || []).filter((t) => t.type === "masuk").reduce((a, b) => a + Number(b.amount || 0), 0);
    const keluar = (fund.transactions || []).filter((t) => t.type === "keluar").reduce((a, b) => a + Number(b.amount || 0), 0);
    return { masuk, keluar, saldo: masuk - keluar };
  }

  function compressImageFile(file, maxW = 1200, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function updateBadges() {
    document.getElementById("brandInitials").textContent = data.profile.initials || "WK";
    document.getElementById("brandClassName").textContent = data.profile.name || "Web Kelas";
    document.getElementById("brandYear").textContent = data.profile.year || "";
    document.title = `${data.profile.name} — Web Portal Kelas`;

    const activePr = data.homework.filter((h) => h.status !== "selesai").length;
    document.getElementById("badge-pr").textContent = activePr;
    document.getElementById("badge-memory").textContent = data.memories.length;

    const roleDot = document.getElementById("roleDot");
    const roleLabel = document.getElementById("roleLabel");
    const authBtn = document.getElementById("authBtn");
    const topbarAuthBtn = document.getElementById("topbarAuthBtn");

    if (role === "wali") {
      roleDot.className = "role-dot editor";
      roleLabel.textContent = "Wali Kelas (Admin Penuh)";
      authBtn.textContent = "Keluar Mode Editor";
      topbarAuthBtn.textContent = "Wali Kelas · Keluar";
    } else if (role === "pengurus") {
      roleDot.className = "role-dot editor";
      roleLabel.textContent = "Pengurus Kelas (Editor)";
      authBtn.textContent = "Keluar Mode Editor";
      topbarAuthBtn.textContent = "Pengurus · Keluar";
    } else {
      roleDot.className = "role-dot";
      roleLabel.textContent = "Siswa (Lihat Saja)";
      authBtn.textContent = "Masuk Pengurus / Wali";
      topbarAuthBtn.textContent = "Masuk Editor";
    }
  }

  // Modal Helpers
  function openModal(html, large = false) {
    const backdrop = document.getElementById("modalBackdrop");
    const box = document.getElementById("modalBox");
    box.className = large ? "modal modal-lg" : "modal";
    box.innerHTML = html;
    backdrop.classList.add("open");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
  }

  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    const open = document.getElementById("modalBackdrop").classList.contains("open");
    if (!open) return;
    if (e.key === "Escape") {
      lightboxIndex = -1;
      closeModal();
    } else if (lightboxIndex >= 0 && e.key === "ArrowRight") {
      navigateLightbox(1);
    } else if (lightboxIndex >= 0 && e.key === "ArrowLeft") {
      navigateLightbox(-1);
    }
  });

  // Theme Toggle
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem(THEME_KEY, t);
    const icon = document.getElementById("themeIcon");
    if (t === "dark") {
      icon.innerHTML = `<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>`;
    } else {
      icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // Auth Modal
  function openAuthModal() {
    if (role) {
      role = null;
      toast("Kembali ke mode Siswa (lihat saja).");
      updateBadges();
      render();
      return;
    }
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">Masuk Mode Editor</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <p class="text-muted text-sm mb-4">
        Siswa biasa bisa melihat semua informasi kelas tanpa login. Hanya <strong>Pengurus Kelas</strong> dan <strong>Wali Kelas</strong> yang dapat menambah atau mengubah data.
      </p>
      <div class="field">
        <label for="loginRole">Pilih Peran</label>
        <select id="loginRole" class="select" style="width:100%">
          <option value="pengurus">Pengurus Kelas (Ketua / Sekretaris / Bendahara)</option>
          <option value="wali">Wali Kelas (Akses Penuh + Kelola PIN & Siswa)</option>
        </select>
      </div>
      <div class="field">
        <label for="loginPin">PIN Akses</label>
        <input id="loginPin" class="input" type="password" inputmode="numeric" placeholder="Masukkan PIN..." style="width:100%" />
      </div>
      <div class="info-banner" style="margin-bottom:0">
        <div>
          <strong>PIN Demo Awal:</strong> Pengurus = <code>2026</code> · Wali Kelas = <code>1234</code>.<br />
          <span class="text-xs text-muted">PIN dapat diganti oleh Wali Kelas di menu Pengaturan. Proteksi ini berjalan di browser (client-side).</span>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.submitLogin()">Masuk</button>
      </div>
    `);
    setTimeout(() => document.getElementById("loginPin")?.focus(), 60);
    document.getElementById("loginPin")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitLogin();
    });
  }

  function submitLogin() {
    const chosen = document.getElementById("loginRole").value;
    const pin = document.getElementById("loginPin").value.trim();
    if (pin === data.pins[chosen]) {
      role = chosen;
      closeModal();
      updateBadges();
      render();
      toast(`Berhasil masuk sebagai ${chosen === "wali" ? "Wali Kelas" : "Pengurus Kelas"}.`);
    } else {
      toast("PIN salah! Periksa kembali PIN demo atau hubungi Wali Kelas.");
    }
  }

  document.getElementById("authBtn").addEventListener("click", openAuthModal);
  document.getElementById("topbarAuthBtn").addEventListener("click", openAuthModal);

  // Mobile Menu
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay.classList.add("open");
  });
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  });

  // Navigation
  const VIEW_TITLES = {
    beranda: "Beranda Kelas",
    absen: "Absen & My Spiritual Journal (MSJ)",
    pr: "List PR & Tugas",
    mapel: "Jadwal Mata Pelajaran",
    dana: "Dana Pengumpulan Khusus",
    piket: "Jadwal Piket & Ketidakhadiran",
    memory: "Memory Kelas",
    pengaturan: "Pengaturan & Hak Akses"
  };

  function go(view) {
    currentView = view;
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    document.getElementById("topbarTitle").textContent = VIEW_TITLES[view] || "Web Kelas";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => go(btn.dataset.view));
  });

  document.getElementById("topbarDate").textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Ensure date records exist when editing
  function getAttendanceMap(date) {
    return data.attendance[date] || {};
  }
  function getMsjMap(date) {
    return data.msj[date] || {};
  }

  // ---- VIEWS ----
  function render() {
    const main = document.getElementById("mainContent");
    if (currentView === "beranda") main.innerHTML = renderBeranda();
    else if (currentView === "absen") main.innerHTML = renderAbsen();
    else if (currentView === "pr") main.innerHTML = renderPR();
    else if (currentView === "mapel") main.innerHTML = renderMapel();
    else if (currentView === "dana") main.innerHTML = renderDana();
    else if (currentView === "piket") main.innerHTML = renderPiket();
    else if (currentView === "memory") main.innerHTML = renderMemory();
    else if (currentView === "pengaturan") main.innerHTML = renderPengaturan();
  }

  function renderBeranda() {
    const today = todayISO();
    const todayName = JS_DAY_MAP[new Date().getDay()] || "Senin";
    const att = getAttendanceMap(today);
    const msj = getMsjMap(today);
    const totalStudents = data.students.length || 1;
    const hadirCount = data.students.filter((s) => (att[s.id]?.status || "hadir") === "hadir").length;
    const msjLengkap = data.students.filter((s) => msj[s.id]?.status === "lengkap").length;
    const activePr = data.homework.filter((h) => h.status !== "selesai");
    const todayMapel = data.schedule[todayName] || [];
    const todayPiket = data.piket[todayName] || [];
    const todayPiketAbs = data.piketAbsences.filter((a) => a.date === today);

    const totalSaldoDana = data.funds.reduce((sum, f) => sum + fundTotals(f).saldo, 0);

    return `
      <section class="hero-banner">
        <img class="hero-banner-img" src="${escapeHTML(data.profile.bannerUrl)}" alt="Banner ${escapeHTML(data.profile.name)}" style="object-position:${escapeHTML(data.profile.bannerPos || "center")}" onerror="this.src='assets/banner.jpg'" />
        <div class="hero-banner-scrim"></div>
        <div class="hero-banner-content">
          <div>
            <div class="hero-eyebrow">${escapeHTML(data.profile.school)} · ${escapeHTML(data.profile.year)} · Wali: ${escapeHTML(data.profile.homeroom)}</div>
            <h1 class="hero-heading">${escapeHTML(data.profile.name)}</h1>
            <p class="hero-motto">${escapeHTML(data.profile.motto)}</p>
          </div>
          <div class="hero-banner-actions">
            ${isEditor() ? `<button class="hero-glass-btn" onclick="window.__wk.openBannerModal()">Atur Banner Desktop</button>` : ""}
            <button class="hero-glass-btn" onclick="window.__wk.go('memory')">Lihat Memory (${data.memories.length})</button>
          </div>
        </div>
      </section>

      ${data.profile.announcement ? `
        <div class="info-banner">
          <div>
            <strong>Info Kelas:</strong> ${escapeHTML(data.profile.announcement)}
          </div>
          ${isEditor() ? `<button class="btn btn-ghost btn-sm" style="margin-left:auto" onclick="window.__wk.openBannerModal()">Edit</button>` : ""}
        </div>
      ` : ""}

      <div class="stats-grid">
        <div class="stat-card" onclick="window.__wk.go('absen')">
          <div class="stat-label">Hadir Hari Ini</div>
          <div class="stat-value">${hadirCount}/${data.students.length}</div>
          <div class="stat-meta">${Math.round((hadirCount / totalStudents) * 100)}% siswa hadir tepat waktu</div>
        </div>
        <div class="stat-card" onclick="window.__wk.go('absen'); window.__wk.setAbsenTab('msj')">
          <div class="stat-label">MSJ Lengkap Hari Ini</div>
          <div class="stat-value">${msjLengkap}/${data.students.length}</div>
          <div class="stat-meta">My Spiritual Journal harian</div>
        </div>
        <div class="stat-card" onclick="window.__wk.go('pr')">
          <div class="stat-label">PR Aktif</div>
          <div class="stat-value">${activePr.length}</div>
          <div class="stat-meta">${activePr.filter((p) => p.priority === "tinggi").length} prioritas tinggi</div>
        </div>
        <div class="stat-card" onclick="window.__wk.go('dana')">
          <div class="stat-label">Saldo Dana Khusus</div>
          <div class="stat-value" style="font-size:21px">${formatRupiah(totalSaldoDana)}</div>
          <div class="stat-meta">${data.funds.length} tujuan pengumpulan aktif</div>
        </div>
      </div>

      <div class="grid-main-side">
        <div class="card">
          <div class="flex items-center justify-between mb-3">
            <h2 style="margin:0;font-size:16px">Jadwal Mapel — ${todayName}</h2>
            <button class="btn btn-ghost btn-sm" onclick="window.__wk.go('mapel')">Semua Hari →</button>
          </div>
          ${todayMapel.length ? `
            <div class="mini-list">
              ${todayMapel.map((m) => `
                <div class="mini-row">
                  <div>
                    <div class="mini-row-title">${escapeHTML(m.subject)}</div>
                    <div class="mini-row-sub">${escapeHTML(m.teacher)} · ${escapeHTML(m.room)}</div>
                  </div>
                  <span class="badge badge-neutral">${escapeHTML(m.time)}</span>
                </div>
              `).join("")}
            </div>
          ` : `<div class="empty-state">Tidak ada jadwal pelajaran untuk hari ${todayName}.</div>`}

          <div class="flex items-center justify-between mt-4 mb-3">
            <h2 style="margin:0;font-size:16px">PR Terdekat</h2>
            <button class="btn btn-ghost btn-sm" onclick="window.__wk.go('pr')">Lihat Semua →</button>
          </div>
          <div class="mini-list">
            ${activePr.slice(0, 3).map((p) => `
              <div class="mini-row">
                <div>
                  <div class="mini-row-title">${escapeHTML(p.title)}</div>
                  <div class="mini-row-sub">${escapeHTML(p.subject)} · Deadline ${formatDateID(p.dueDate)}</div>
                </div>
                <span class="badge ${p.priority === "tinggi" ? "badge-danger" : p.priority === "sedang" ? "badge-warning" : "badge-neutral"}">${p.priority}</span>
              </div>
            `).join("") || `<div class="text-muted text-sm">Semua PR sudah selesai!</div>`}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <h2 style="margin:0;font-size:16px">Piket ${todayName}</h2>
              <button class="btn btn-ghost btn-sm" onclick="window.__wk.go('piket')">Kelola →</button>
            </div>
            <div class="mini-list">
              ${todayPiket.map((p) => {
                const abs = todayPiketAbs.find((a) => a.studentId === p.studentId);
                return `
                  <div class="piket-member ${abs ? "absent" : ""}">
                    <div>
                      <strong>${escapeHTML(studentById(p.studentId).name)}</strong>
                      <div class="text-xs text-muted">${escapeHTML(p.task)}${abs ? ` · Tidak piket: ${escapeHTML(abs.reason)}` : ""}</div>
                    </div>
                    <span class="badge ${abs ? "badge-danger" : "badge-success"}">${abs ? "Absen" : "Tugas"}</span>
                  </div>
                `;
              }).join("") || `<div class="text-muted text-sm">Tidak ada jadwal piket hari ini.</div>`}
            </div>
          </div>

          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <h2 style="margin:0;font-size:16px">Dana Khusus Populer</h2>
              <button class="btn btn-ghost btn-sm" onclick="window.__wk.go('dana')">Rincian →</button>
            </div>
            <div class="mini-list">
              ${data.funds.slice(0, 2).map((f) => {
                const tot = fundTotals(f);
                const pct = f.target ? Math.min(100, Math.round((tot.masuk / f.target) * 100)) : 0;
                return `
                  <div>
                    <div class="flex justify-between text-sm mb-2">
                      <strong>${escapeHTML(f.name)}</strong>
                      <span class="num">${pct}%</span>
                    </div>
                    <div class="progress"><div class="progress-fill" style="width:${pct}%"></div></div>
                    <div class="flex justify-between text-xs text-muted mt-2">
                      <span>Terkumpul ${formatRupiah(tot.masuk)}</span>
                      <span>Saldo ${formatRupiah(tot.saldo)}</span>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      </div>

      <section class="mt-4">
        <div class="flex items-center justify-between mb-3">
          <h2 style="margin:0;font-size:17px">Kilas Memory Kelas</h2>
          <button class="btn btn-secondary btn-sm" onclick="window.__wk.go('memory')">Buka Galeri Penuh →</button>
        </div>
        <div class="memory-grid">
          ${data.memories.slice(0, 3).map((m, idx) => `
            <div class="memory-card">
              <div class="memory-img-wrap" onclick="window.__wk.openLightbox('${m.id}')">
                <img src="${escapeHTML(m.url)}" alt="${escapeHTML(m.caption)}" loading="lazy" />
              </div>
              <div class="memory-body">
                <p class="memory-caption">${escapeHTML(m.caption)}</p>
                <div class="memory-meta">
                  <span class="badge badge-primary">${escapeHTML(m.album)}</span>
                  <span>${formatDateID(m.date)}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderAbsen() {
    const activeCats = absenTab === "msj" ? data.msjCategories : data.attendanceCategories;
    const recordMap = absenTab === "msj" ? getMsjMap(absenDate) : getAttendanceMap(absenDate);

    // Filter students
    const filtered = data.students.filter((s) => {
      const matchName = s.name.toLowerCase().includes(absenSearch.toLowerCase());
      const st = recordMap[s.id]?.status || (absenTab === "msj" ? "belum" : "hadir");
      const matchCat = absenFilter === "semua" || st === absenFilter;
      return matchName && matchCat;
    });

    // Counts per category
    const counts = {};
    activeCats.forEach((c) => { counts[c.id] = 0; });
    data.students.forEach((s) => {
      const st = recordMap[s.id]?.status || (absenTab === "msj" ? "belum" : "hadir");
      counts[st] = (counts[st] || 0) + 1;
    });

    let bodyHTML = "";
    if (absenTab === "rekap") {
      const allAttDates = Object.keys(data.attendance).sort().reverse();
      const allMsjDates = Object.keys(data.msj).sort().reverse();
      bodyHTML = `
        <div class="card mb-4">
          <div class="flex items-center justify-between wrap gap-2 mb-3">
            <div>
              <h3 style="margin:0;font-size:16px">Rekap Kehadiran Kelas (${allAttDates.length} hari tercatat)</h3>
              <p class="text-xs text-muted" style="margin:2px 0 0">Akumulasi seluruh tanggal yang sudah diisi pengurus.</p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.__wk.exportAbsenCSV()">Ekspor CSV</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama Siswa</th>
                  ${data.attendanceCategories.map((c) => `<th>${escapeHTML(c.label)}</th>`).join("")}
                  <th>MSJ Lengkap</th>
                </tr>
              </thead>
              <tbody>
                ${data.students.map((s) => {
                  const row = data.attendanceCategories.map((c) => {
                    const n = allAttDates.filter((d) => (data.attendance[d]?.[s.id]?.status) === c.id).length;
                    return `<td class="num">${n}</td>`;
                  }).join("");
                  const msjOk = allMsjDates.filter((d) => (data.msj[d]?.[s.id]?.status) === "lengkap").length;
                  return `<tr><td>${s.no}</td><td><strong>${escapeHTML(s.name)}</strong></td>${row}<td class="num text-success">${msjOk}/${allMsjDates.length}</td></tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (absenTab === "kelas") {
      bodyHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Siswa</th>
                <th>Status Kehadiran (${formatDateID(absenDate)})</th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((s) => {
                const entry = recordMap[s.id] || { status: "hadir", note: "" };
                const cat = catObj(data.attendanceCategories, entry.status);
                return `
                  <tr>
                    <td>${s.no}</td>
                    <td>
                      <strong>${escapeHTML(s.name)}</strong>
                      ${s.role !== "Siswa" ? `<div class="text-xs text-muted">${escapeHTML(s.role)}</div>` : ""}
                    </td>
                    <td>
                      ${isEditor() ? `
                        <div class="status-row">
                          ${data.attendanceCategories.map((c) => `
                            <button class="status-btn ${entry.status === c.id ? "active" : ""}" onclick="window.__wk.setAttendance('${s.id}', '${c.id}')">${escapeHTML(c.label)}</button>
                          `).join("")}
                        </div>
                      ` : `<span class="badge badge-${cat.tone}">${escapeHTML(cat.label)}</span>`}
                    </td>
                    <td>
                      ${isEditor()
                        ? `<input class="input" style="width:100%;min-width:160px;padding:6px 8px" value="${escapeHTML(entry.note || "")}" placeholder="Alasan / keterangan..." onchange="window.__wk.setAttendanceNote('${s.id}', this.value)" />`
                        : `<span class="text-muted text-sm">${escapeHTML(entry.note || "—")}</span>`
                      }
                    </td>
                  </tr>
                `;
              }).join("") || `<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">Tidak ada siswa cocok dengan filter.</td></tr>`}
            </tbody>
          </table>
        </div>
      `;
    } else {
      bodyHTML = `
        <div class="info-banner">
          <div>
            <strong>My Spiritual Journal (MSJ):</strong> Pantau konsistensi ibadah & refleksi harian siswa. Klik butir checklist untuk memperbarui status otomatis${isEditor() ? "" : " (mode lihat saja)"}.
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Siswa</th>
                <th>Checklist Jurnal Harian</th>
                <th>Kategori MSJ</th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((s) => {
                const entry = recordMap[s.id] || { status: "belum", note: "", checks: {} };
                const cat = catObj(data.msjCategories, entry.status);
                return `
                  <tr>
                    <td>${s.no}</td>
                    <td><strong>${escapeHTML(s.name)}</strong></td>
                    <td>
                      <div class="flex wrap gap-2" style="gap:5px">
                        ${MSJ_ITEMS.map((item) => {
                          const checked = Boolean(entry.checks?.[item.key]);
                          return `<button class="msj-chip ${checked ? "checked" : ""}" ${isEditor() ? "" : "disabled"} onclick="window.__wk.toggleMsjCheck('${s.id}', '${item.key}')">${checked ? "✓ " : ""}${escapeHTML(item.label)}</button>`;
                        }).join("")}
                      </div>
                    </td>
                    <td>
                      ${isEditor() ? `
                        <select class="select" onchange="window.__wk.setMsjStatus('${s.id}', this.value)">
                          ${data.msjCategories.map((c) => `<option value="${c.id}" ${entry.status === c.id ? "selected" : ""}>${escapeHTML(c.label)}</option>`).join("")}
                        </select>
                      ` : `<span class="badge badge-${cat.tone}">${escapeHTML(cat.label)}</span>`}
                    </td>
                    <td>
                      ${isEditor()
                        ? `<input class="input" style="width:100%;min-width:140px;padding:6px 8px" value="${escapeHTML(entry.note || "")}" placeholder="Catatan MSJ..." onchange="window.__wk.setMsjNote('${s.id}', this.value)" />`
                        : `<span class="text-muted text-sm">${escapeHTML(entry.note || "—")}</span>`}
                    </td>
                  </tr>
                `;
              }).join("") || `<tr><td colspan="5" style="text-align:center;color:var(--text-muted)">Tidak ada siswa cocok dengan filter.</td></tr>`}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Absen & My Spiritual Journal (MSJ)</h1>
          <p class="section-desc">Kehadiran kelas dengan beragam kategori + jurnal spiritual harian siswa.</p>
        </div>
        <div class="tab-strip">
          <button class="tab-btn ${absenTab === "kelas" ? "active" : ""}" onclick="window.__wk.setAbsenTab('kelas')">Absen Kelas</button>
          <button class="tab-btn ${absenTab === "msj" ? "active" : ""}" onclick="window.__wk.setAbsenTab('msj')">Absen MSJ</button>
          <button class="tab-btn ${absenTab === "rekap" ? "active" : ""}" onclick="window.__wk.setAbsenTab('rekap')">Rekap Total</button>
        </div>
      </div>

      ${absenTab !== "rekap" ? `
        <div class="toolbar">
          <div class="toolbar-group">
            <input type="date" class="input" value="${absenDate}" onchange="window.__wk.setAbsenDate(this.value)" />
            <input type="search" class="input" placeholder="Cari nama siswa..." value="${escapeHTML(absenSearch)}" oninput="window.__wk.setAbsenSearch(this.value)" />
            <select class="select" onchange="window.__wk.setAbsenFilter(this.value)">
              <option value="semua" ${absenFilter === "semua" ? "selected" : ""}>Semua Kategori</option>
              ${activeCats.map((c) => `<option value="${c.id}" ${absenFilter === c.id ? "selected" : ""}>${escapeHTML(c.label)} (${counts[c.id] || 0})</option>`).join("")}
            </select>
          </div>
          <div class="toolbar-group">
            ${isEditor() ? `<button class="btn btn-primary btn-sm" onclick="window.__wk.markAllDefault()">${absenTab === "msj" ? "Tandai Semua Lengkap" : "Tandai Semua Hadir"}</button>` : ""}
            <button class="btn btn-secondary btn-sm" onclick="window.__wk.exportAbsenCSV()">Ekspor CSV</button>
          </div>
        </div>
        <div class="flex wrap gap-2 mb-3">
          ${activeCats.map((c) => `<span class="badge badge-${c.tone}">${escapeHTML(c.label)}: ${counts[c.id] || 0}</span>`).join("")}
        </div>
      ` : ""}

      ${bodyHTML}
    `;
  }

  function renderPR() {
    const list = data.homework.filter((h) => {
      const stMatch = prFilterStatus === "semua" || h.status === prFilterStatus;
      const q = prSearch.toLowerCase();
      const qMatch = h.title.toLowerCase().includes(q) || h.subject.toLowerCase().includes(q);
      return stMatch && qMatch;
    });

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">List PR & Tugas</h1>
          <p class="section-desc">Siswa bisa mencentang daftar pribadi untuk pengingat sudah dikerjakan.</p>
        </div>
        ${isEditor() ? `<button class="btn btn-primary" onclick="window.__wk.openPRModal()">+ Tambah PR Baru</button>` : ""}
      </div>

      <div class="toolbar">
        <div class="toolbar-group">
          <input type="search" class="input" placeholder="Cari mapel atau judul PR..." value="${escapeHTML(prSearch)}" oninput="window.__wk.setPrSearch(this.value)" />
          <div class="tab-strip">
            <button class="tab-btn ${prFilterStatus === "semua" ? "active" : ""}" onclick="window.__wk.setPrFilter('semua')">Semua</button>
            <button class="tab-btn ${prFilterStatus === "aktif" ? "active" : ""}" onclick="window.__wk.setPrFilter('aktif')">Aktif</button>
            <button class="tab-btn ${prFilterStatus === "selesai" ? "active" : ""}" onclick="window.__wk.setPrFilter('selesai')">Selesai</button>
          </div>
        </div>
      </div>

      <div class="mini-list">
        ${list.map((h) => {
          const personalDone = Boolean(personalPrDone[h.id]);
          const isClosed = h.status === "selesai" || personalDone;
          return `
            <article class="hw-item ${isClosed ? "done" : ""}">
              <input type="checkbox" class="hw-check" ${personalDone ? "checked" : ""} title="Tandai selesai (catatan pribadi di perangkatmu)" onchange="window.__wk.togglePersonalPR('${h.id}')" />
              <div class="hw-body">
                <div class="flex wrap items-center gap-2">
                  <span class="badge badge-primary">${escapeHTML(h.subject)}</span>
                  <span class="badge ${h.priority === "tinggi" ? "badge-danger" : h.priority === "sedang" ? "badge-warning" : "badge-neutral"}">Prioritas ${escapeHTML(h.priority)}</span>
                  ${h.status === "selesai" ? `<span class="badge badge-success">Ditutup Kelas</span>` : ""}
                </div>
                <h3 class="hw-title">${escapeHTML(h.title)}</h3>
                <p class="hw-desc">${escapeHTML(h.description)}</p>
                <div class="hw-meta">
                  <span>Deadline: <strong>${formatDateID(h.dueDate)}</strong></span>
                  <span>·</span>
                  <span>Dicatat oleh ${escapeHTML(h.createdBy || "Pengurus")}</span>
                </div>
              </div>
              ${isEditor() ? `
                <div class="flex gap-2">
                  <button class="btn btn-secondary btn-sm" onclick="window.__wk.openPRModal('${h.id}')">Edit</button>
                  <button class="btn btn-danger btn-sm" onclick="window.__wk.deletePR('${h.id}')">Hapus</button>
                </div>
              ` : ""}
            </article>
          `;
        }).join("") || `<div class="empty-state">Tidak ada PR pada filter ini.</div>`}
      </div>
    `;
  }

  function renderMapel() {
    const todayName = JS_DAY_MAP[new Date().getDay()] || "";
    const activeDays = DAYS.filter((d) => d !== "Sabtu" || (data.schedule.Sabtu?.length || 0) > 0 || isEditor());
    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Jadwal Mata Pelajaran</h1>
          <p class="section-desc">Hari ini otomatis disorot agar mudah dicek sebelum berangkat sekolah.</p>
        </div>
        ${isEditor() ? `<button class="btn btn-primary" onclick="window.__wk.openMapelModal()">+ Tambah Slot Mapel</button>` : ""}
      </div>

      <div class="grid-3">
        ${activeDays.map((day) => {
          const slots = data.schedule[day] || [];
          return `
            <div class="day-card ${day === todayName ? "today" : ""}">
              <div class="day-card-head">
                <span class="day-name">${day}</span>
                ${day === todayName ? `<span class="badge badge-primary">Hari Ini</span>` : `<span class="text-xs text-muted">${slots.length} mapel</span>`}
              </div>
              ${slots.map((slot) => `
                <div class="slot-item">
                  <div>
                    <div class="slot-time">${escapeHTML(slot.time)}</div>
                    <div class="slot-subject">${escapeHTML(slot.subject)}</div>
                    <div class="slot-teacher">${escapeHTML(slot.teacher)} · ${escapeHTML(slot.room)}</div>
                  </div>
                  ${isEditor() ? `
                    <div class="flex gap-2" style="gap:4px">
                      <button class="btn btn-ghost btn-sm" onclick="window.__wk.openMapelModal('${day}', '${slot.id}')">✎</button>
                      <button class="btn btn-ghost btn-sm text-danger" onclick="window.__wk.deleteMapel('${day}', '${slot.id}')">×</button>
                    </div>
                  ` : ""}
                </div>
              `).join("") || `<div class="text-sm text-muted">Belum ada jadwal.</div>`}
              ${isEditor() ? `<button class="btn btn-secondary btn-sm mt-2" onclick="window.__wk.openMapelModal('${day}')">+ Tambah di ${day}</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderDana() {
    const selectedFund = selectedFundId === "all" ? null : data.funds.find((f) => f.id === selectedFundId) || data.funds[0] || null;
    if (selectedFund) selectedFundId = selectedFund.id;

    let detailHTML = "";
    if (!data.funds.length) {
      detailHTML = `<div class="empty-state">Belum ada tujuan pengumpulan dana khusus.</div>`;
    } else if (selectedFundId === "all") {
      const allTx = data.funds.flatMap((f) => (f.transactions || []).map((t) => ({ ...t, fundName: f.name, fundId: f.id }))).sort((a, b) => b.date.localeCompare(a.date));
      const sumIn = allTx.filter((t) => t.type === "masuk").reduce((a, b) => a + Number(b.amount || 0), 0);
      const sumOut = allTx.filter((t) => t.type === "keluar").reduce((a, b) => a + Number(b.amount || 0), 0);
      detailHTML = `
        <div class="card">
          <h3 style="margin:0 0 12px;font-size:17px">Ringkasan Gabungan Semua Tujuan</h3>
          <div class="grid-3 mb-4">
            <div class="mini-row"><div><div class="mini-row-sub">Total Pemasukan</div><div class="font-bold text-success">${formatRupiah(sumIn)}</div></div></div>
            <div class="mini-row"><div><div class="mini-row-sub">Total Pengeluaran</div><div class="font-bold text-danger">${formatRupiah(sumOut)}</div></div></div>
            <div class="mini-row"><div><div class="mini-row-sub">Saldo Tersedia</div><div class="font-bold">${formatRupiah(sumIn - sumOut)}</div></div></div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tanggal</th><th>Tujuan Dana</th><th>Jenis</th><th>Untuk Apa / Keterangan</th><th>Pihak / Metode</th><th>Nominal</th></tr></thead>
              <tbody>
                ${allTx.map((t) => `
                  <tr>
                    <td>${formatDateID(t.date)}</td>
                    <td><span class="badge badge-neutral">${escapeHTML(t.fundName)}</span></td>
                    <td><span class="badge ${t.type === "masuk" ? "badge-success" : "badge-danger"}">${t.type === "masuk" ? "Pemasukan" : "Pengeluaran"}</span></td>
                    <td>${escapeHTML(t.purpose)}</td>
                    <td class="text-muted text-sm">${escapeHTML(t.party)} · ${escapeHTML(t.method)}</td>
                    <td class="num ${t.type === "masuk" ? "text-success" : "text-danger"}">${t.type === "masuk" ? "+" : "-"}${formatRupiah(t.amount)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (selectedFund) {
      const tot = fundTotals(selectedFund);
      const pct = selectedFund.target ? Math.min(100, Math.round((tot.masuk / selectedFund.target) * 100)) : 0;
      const txs = [...(selectedFund.transactions || [])].sort((a, b) => b.date.localeCompare(a.date));
      const paidSet = new Set(selectedFund.paidStudents || []);
      detailHTML = `
        <div class="card mb-4">
          <div class="flex wrap items-center justify-between gap-3 mb-3">
            <div>
              <div class="flex items-center gap-2">
                <h2 style="margin:0;font-size:20px">${escapeHTML(selectedFund.name)}</h2>
                <span class="badge ${selectedFund.status === "selesai" ? "badge-success" : "badge-primary"}">${selectedFund.status === "selesai" ? "Selesai" : "Aktif"}</span>
              </div>
              <p class="text-muted text-sm" style="margin:4px 0 0">${escapeHTML(selectedFund.description)}</p>
              <div class="text-xs text-muted mt-2">Batas waktu: <strong>${formatDateID(selectedFund.deadline)}</strong>${selectedFund.perStudent ? ` · Patokan sukarela/iuran: <strong>${formatRupiah(selectedFund.perStudent)}/siswa</strong>` : ""}</div>
            </div>
            ${isEditor() ? `
              <div class="flex wrap gap-2">
                <button class="btn btn-primary btn-sm" onclick="window.__wk.openTxModal('${selectedFund.id}')">+ Catat Transaksi</button>
                <button class="btn btn-secondary btn-sm" onclick="window.__wk.openFundModal('${selectedFund.id}')">Edit Tujuan</button>
                <button class="btn btn-danger btn-sm" onclick="window.__wk.deleteFund('${selectedFund.id}')">Hapus</button>
              </div>
            ` : ""}
          </div>

          <div class="grid-3 mb-3">
            <div class="mini-row"><div><div class="mini-row-sub">Total Pemasukan</div><div class="font-bold text-success" style="font-size:18px">${formatRupiah(tot.masuk)}</div></div></div>
            <div class="mini-row"><div><div class="mini-row-sub">Total Pengeluaran</div><div class="font-bold text-danger" style="font-size:18px">${formatRupiah(tot.keluar)}</div></div></div>
            <div class="mini-row"><div><div class="mini-row-sub">Saldo Tujuan Ini</div><div class="font-bold" style="font-size:18px">${formatRupiah(tot.saldo)}</div></div></div>
          </div>

          <div class="flex justify-between text-xs text-muted mb-2">
            <span>Progres pengumpulan terhadap target ${formatRupiah(selectedFund.target)}</span>
            <strong>${pct}%</strong>
          </div>
          <div class="progress mb-4"><div class="progress-fill ${pct >= 100 ? "success" : ""}" style="width:${pct}%"></div></div>

          <h3 style="margin:0 0 10px;font-size:15px">Riwayat Pemasukan & Pengeluaran ("Untuk Apa")</h3>
          <div class="table-wrap mb-4">
            <table>
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Jenis</th>
                  <th>Untuk Apa / Keperluan</th>
                  <th>Pihak / Metode</th>
                  <th>Nominal</th>
                  ${isEditor() ? `<th>Aksi</th>` : ""}
                </tr>
              </thead>
              <tbody>
                ${txs.map((t) => `
                  <tr>
                    <td>${formatDateID(t.date)}</td>
                    <td><span class="badge ${t.type === "masuk" ? "badge-success" : "badge-danger"}">${t.type === "masuk" ? "Masuk" : "Keluar"}</span></td>
                    <td>${escapeHTML(t.purpose)}</td>
                    <td class="text-muted text-sm">${escapeHTML(t.party)} · ${escapeHTML(t.method)}</td>
                    <td class="num ${t.type === "masuk" ? "text-success" : "text-danger"}">${t.type === "masuk" ? "+" : "-"}${formatRupiah(t.amount)}</td>
                    ${isEditor() ? `<td><button class="btn btn-danger btn-sm" onclick="window.__wk.deleteTx('${selectedFund.id}', '${t.id}')">Hapus</button></td>` : ""}
                  </tr>
                `).join("") || `<tr><td colspan="${isEditor() ? 6 : 5}" style="text-align:center;color:var(--text-muted)">Belum ada transaksi dicatat.</td></tr>`}
              </tbody>
            </table>
          </div>

          <div class="flex items-center justify-between wrap gap-2 mb-2">
            <h3 style="margin:0;font-size:15px">Partisipasi Siswa (${paidSet.size}/${data.students.length} sudah berkontribusi)</h3>
            ${isEditor() ? `<span class="text-xs text-muted">Klik nama untuk menandai sudah/belum ikut</span>` : ""}
          </div>
          <div class="flex wrap gap-2">
            ${data.students.map((s) => {
              const paid = paidSet.has(s.id);
              return `<button class="msj-chip ${paid ? "checked" : ""}" ${isEditor() ? "" : "disabled"} onclick="window.__wk.toggleContributor('${selectedFund.id}', '${s.id}')">${paid ? "✓ " : ""}${escapeHTML(s.name)}</button>`;
            }).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Dana Pengumpulan Khusus</h1>
          <p class="section-desc">Bukan kas mingguan rutin — setiap pengumpulan dana punya tujuan custom, pemasukan, pengeluaran, dan alasan penggunaannya.</p>
        </div>
        <div class="flex gap-2 wrap">
          <button class="btn ${selectedFundId === "all" ? "btn-primary" : "btn-secondary"} btn-sm" onclick="window.__wk.selectFund('all')">Semua Gabungan</button>
          ${isEditor() ? `<button class="btn btn-primary" onclick="window.__wk.openFundModal()">+ Buat Tujuan Baru</button>` : ""}
        </div>
      </div>

      <div class="grid-3 mb-4">
        ${data.funds.map((f) => {
          const tot = fundTotals(f);
          const pct = f.target ? Math.min(100, Math.round((tot.masuk / f.target) * 100)) : 0;
          return `
            <div class="fund-card ${selectedFundId === f.id ? "selected" : ""}" onclick="window.__wk.selectFund('${f.id}')">
              <div class="flex items-center justify-between gap-2">
                <h3 class="fund-title">${escapeHTML(f.name)}</h3>
                <span class="badge ${f.status === "selesai" ? "badge-success" : "badge-accent"}">${pct}%</span>
              </div>
              <div class="progress"><div class="progress-fill ${pct >= 100 ? "success" : "accent"}" style="width:${pct}%"></div></div>
              <div class="fund-figures">
                <span>Masuk: ${formatRupiah(tot.masuk)}</span>
                <span>Saldo: <strong>${formatRupiah(tot.saldo)}</strong></span>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      ${detailHTML}
    `;
  }

  function renderPiket() {
    const activeDays = DAYS.filter((d) => d !== "Sabtu" || (data.piket.Sabtu?.length || 0) > 0);
    const recentAbs = [...data.piketAbsences].sort((a, b) => b.date.localeCompare(a.date));

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Jadwal Piket Rutin</h1>
          <p class="section-desc">Bisa dirotasi rutin, diedit anggota per hari, serta mencatat siapa yang tidak piket beserta alasannya.</p>
        </div>
        ${isEditor() ? `
          <div class="flex wrap gap-2">
            <button class="btn btn-secondary" onclick="window.__wk.rotatePiket()">↻ Rotasi 1 Hari</button>
            <button class="btn btn-accent" onclick="window.__wk.openPiketAbsenceModal()">+ Catat Tidak Piket</button>
          </div>
        ` : ""}
      </div>

      <div class="grid-3 mb-4">
        ${activeDays.map((day) => {
          const team = data.piket[day] || [];
          const dayAbs = data.piketAbsences.filter((a) => a.day === day && a.date === piketDate);
          return `
            <div class="day-card">
              <div class="day-card-head">
                <span class="day-name">${day}</span>
                ${isEditor() ? `<button class="btn btn-ghost btn-sm" onclick="window.__wk.openPiketAssignModal('${day}')">+ Anggota</button>` : `<span class="text-xs text-muted">${team.length} siswa</span>`}
              </div>
              ${team.map((item, idx) => {
                const abs = dayAbs.find((a) => a.studentId === item.studentId);
                return `
                  <div class="piket-member ${abs ? "absent" : ""}">
                    <div>
                      <strong>${escapeHTML(studentById(item.studentId).name)}</strong>
                      <div class="text-xs text-muted">${escapeHTML(item.task)}${abs ? ` · <span class="text-danger">Tidak piket: ${escapeHTML(abs.reason)}</span>` : ""}</div>
                    </div>
                    ${isEditor() ? `
                      <div class="flex gap-2" style="gap:4px">
                        <button class="btn btn-ghost btn-sm" title="Catat tidak piket" onclick="window.__wk.openPiketAbsenceModal('${day}', '${item.studentId}')">!</button>
                        <button class="btn btn-ghost btn-sm text-danger" title="Hapus dari hari ini" onclick="window.__wk.removePiketMember('${day}', ${idx})">×</button>
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("") || `<div class="text-sm text-muted">Belum ada anggota piket.</div>`}
            </div>
          `;
        }).join("")}
      </div>

      <div class="card">
        <div class="flex wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 style="margin:0;font-size:17px">Daftar Siswa Tidak Piket & Alasannya</h2>
            <p class="text-xs text-muted" style="margin:2px 0 0">Riwayat ketidakhadiran piket agar adil dan transparan.</p>
          </div>
          <div class="flex items-center gap-2">
            <label class="text-xs text-muted">Cek status tgl:</label>
            <input type="date" class="input" value="${piketDate}" onchange="window.__wk.setPiketDate(this.value)" />
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Hari</th>
                <th>Nama Siswa</th>
                <th>Alasan Tidak Piket</th>
                <th>Pengganti / Tindak Lanjut</th>
                ${isEditor() ? `<th>Aksi</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${recentAbs.map((a) => `
                <tr>
                  <td>${formatDateID(a.date)}</td>
                  <td><span class="badge badge-neutral">${escapeHTML(a.day)}</span></td>
                  <td><strong>${escapeHTML(studentById(a.studentId).name)}</strong></td>
                  <td>${escapeHTML(a.reason)}</td>
                  <td class="text-muted text-sm">${escapeHTML(a.replacement || "—")}</td>
                  ${isEditor() ? `<td><button class="btn btn-danger btn-sm" onclick="window.__wk.deletePiketAbsence('${a.id}')">Hapus</button></td>` : ""}
                </tr>
              `).join("") || `<tr><td colspan="${isEditor() ? 6 : 5}" style="text-align:center;color:var(--text-muted)">Semua piket berjalan lancar, belum ada catatan absen piket.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderMemory() {
    const albums = ["Semua", ...new Set(data.memories.map((m) => m.album).filter(Boolean))];
    const list = data.memories.filter((m) => memoryAlbum === "Semua" || m.album === memoryAlbum);

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Memory Kelas</h1>
          <p class="section-desc">Kumpulan foto kenangan perjalanan, acara, dan keseharian ${escapeHTML(data.profile.name)}.</p>
        </div>
        ${isEditor() ? `<button class="btn btn-primary" onclick="window.__wk.openMemoryModal()">+ Tambah Foto Kenangan</button>` : ""}
      </div>

      <div class="toolbar">
        <div class="tab-strip">
          ${albums.map((a) => `<button class="tab-btn ${memoryAlbum === a ? "active" : ""}" onclick="window.__wk.setMemoryAlbum('${escapeHTML(a)}')">${escapeHTML(a)}</button>`).join("")}
        </div>
      </div>

      <div class="memory-grid">
        ${list.map((m) => `
          <article class="memory-card">
            <div class="memory-img-wrap" onclick="window.__wk.openLightbox('${m.id}')">
              <img src="${escapeHTML(m.url)}" alt="${escapeHTML(m.caption)}" loading="lazy" />
            </div>
            <div class="memory-body">
              <p class="memory-caption">${escapeHTML(m.caption)}</p>
              ${m.note ? `<p class="text-muted text-sm" style="margin:0">${escapeHTML(m.note)}</p>` : ""}
              <div class="memory-meta">
                <span class="badge badge-primary">${escapeHTML(m.album)}</span>
                <span>${formatDateID(m.date)}</span>
              </div>
              ${isEditor() ? `
                <div class="flex gap-2 mt-2">
                  <button class="btn btn-secondary btn-sm" onclick="window.__wk.openMemoryModal('${m.id}')">Edit</button>
                  <button class="btn btn-danger btn-sm" onclick="window.__wk.deleteMemory('${m.id}')">Hapus</button>
                </div>
              ` : ""}
            </div>
          </article>
        `).join("") || `<div class="empty-state" style="grid-column:1/-1">Belum ada foto di album ini.</div>`}
      </div>
    `;
  }

  function renderPengaturan() {
    if (!isEditor()) {
      return `
        <div class="section-head">
          <div>
            <h1 class="section-title">Pengaturan & Hak Akses</h1>
            <p class="section-desc">Khusus Pengurus Kelas dan Wali Kelas.</p>
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 8px">Mode Lihat (Siswa)</h3>
          <p class="text-muted text-sm mb-4">Saat ini kamu melihat web kelas sebagai siswa biasa (hanya baca). Untuk mengedit banner, absen, MSJ, PR, mapel, dana khusus, piket, dan galeri memory, silakan masuk dengan PIN Pengurus atau Wali Kelas.</p>
          <button class="btn btn-primary" onclick="window.__wk.openAuthModal()">Masuk Pengurus / Wali Kelas</button>
        </div>
      `;
    }

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Pengaturan Kelas & Data</h1>
          <p class="section-desc">Masuk sebagai <strong>${isWali() ? "Wali Kelas (Admin Penuh)" : "Pengurus Kelas (Editor)"}</strong>.</p>
        </div>
        <button class="btn btn-secondary" onclick="window.__wk.openBannerModal()">Atur Banner Desktop & Identitas</button>
      </div>

      <div class="grid-2 mb-4">
        <div class="card">
          <div class="flex items-center justify-between mb-3">
            <h3 style="margin:0;font-size:16px">Daftar Siswa (${data.students.length})</h3>
            ${isWali() ? `<button class="btn btn-primary btn-sm" onclick="window.__wk.addStudentPrompt()">+ Tambah Siswa</button>` : ""}
          </div>
          <div class="table-wrap" style="max-height:320px;overflow-y:auto">
            <table style="min-width:0">
              <thead><tr><th>No</th><th>Nama</th><th>Peran</th>${isWali() ? `<th>Aksi</th>` : ""}</tr></thead>
              <tbody>
                ${data.students.map((s) => `
                  <tr>
                    <td>${s.no}</td>
                    <td><strong>${escapeHTML(s.name)}</strong></td>
                    <td><span class="badge ${s.role !== "Siswa" ? "badge-primary" : "badge-neutral"}">${escapeHTML(s.role)}</span></td>
                    ${isWali() ? `<td><button class="btn btn-danger btn-sm" onclick="window.__wk.deleteStudent('${s.id}')">Hapus</button></td>` : ""}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          ${!isWali() ? `<p class="text-xs text-muted mt-2">Tambah/hapus siswa hanya dapat dilakukan oleh Wali Kelas.</p>` : ""}
        </div>

        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="card">
            <h3 style="margin:0 0 10px;font-size:16px">Kategori Kehadiran & MSJ Custom</h3>
            <p class="text-xs text-muted mb-2">Kategori Absen Kelas:</p>
            <div class="flex wrap gap-2 mb-3">
              ${data.attendanceCategories.map((c) => `
                <span class="badge badge-${c.tone}">${escapeHTML(c.label)} ${isWali() && !["hadir","alpa"].includes(c.id) ? `<button style="border:none;background:none;padding:0 0 0 4px;cursor:pointer;color:inherit" onclick="window.__wk.deleteCat('att','${c.id}')">×</button>` : ""}</span>
              `).join("")}
            </div>
            <div class="flex gap-2 mb-3">
              <input id="newAttCat" class="input" placeholder="Tambah kategori kelas..." style="flex:1" />
              <button class="btn btn-secondary btn-sm" onclick="window.__wk.addCat('att')">Tambah</button>
            </div>

            <p class="text-xs text-muted mb-2">Kategori MSJ:</p>
            <div class="flex wrap gap-2 mb-3">
              ${data.msjCategories.map((c) => `
                <span class="badge badge-${c.tone}">${escapeHTML(c.label)} ${isWali() && !["lengkap","belum"].includes(c.id) ? `<button style="border:none;background:none;padding:0 0 0 4px;cursor:pointer;color:inherit" onclick="window.__wk.deleteCat('msj','${c.id}')">×</button>` : ""}</span>
              `).join("")}
            </div>
            <div class="flex gap-2">
              <input id="newMsjCat" class="input" placeholder="Tambah kategori MSJ..." style="flex:1" />
              <button class="btn btn-secondary btn-sm" onclick="window.__wk.addCat('msj')">Tambah</button>
            </div>
          </div>

          ${isWali() ? `
            <div class="card">
              <h3 style="margin:0 0 10px;font-size:16px">Ubah PIN Akses</h3>
              <div class="field-row">
                <div class="field">
                  <label>PIN Pengurus Kelas</label>
                  <input id="pinPengurus" class="input" value="${escapeHTML(data.pins.pengurus)}" />
                </div>
                <div class="field">
                  <label>PIN Wali Kelas</label>
                  <input id="pinWali" class="input" value="${escapeHTML(data.pins.wali)}" />
                </div>
              </div>
              <button class="btn btn-primary btn-sm" onclick="window.__wk.savePins()">Simpan PIN</button>
            </div>
          ` : ""}

          <div class="card">
            <h3 style="margin:0 0 10px;font-size:16px">Backup & Reset Data</h3>
            <p class="text-xs text-muted mb-3">Ekspor file JSON untuk dibagikan atau di-backup sebelum pindah perangkat.</p>
            <div class="flex wrap gap-2">
              <button class="btn btn-secondary btn-sm" onclick="window.__wk.exportJSON()">Export Backup JSON</button>
              <label class="btn btn-secondary btn-sm" style="cursor:pointer">
                Import JSON
                <input type="file" accept="application/json" style="display:none" onchange="window.__wk.importJSON(this)" />
              </label>
              <button class="btn btn-danger btn-sm" onclick="window.__wk.resetDemo()">Reset Data Demo</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ---- MUTATION MODALS & ACTIONS ----
  function openBannerModal() {
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">Atur Banner Desktop & Identitas Kelas</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field-row">
        <div class="field"><label>Nama Kelas</label><input id="bnName" class="input" value="${escapeHTML(data.profile.name)}" /></div>
        <div class="field"><label>Inisial Logo</label><input id="bnInit" class="input" maxlength="3" value="${escapeHTML(data.profile.initials)}" /></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Sekolah</label><input id="bnSchool" class="input" value="${escapeHTML(data.profile.school)}" /></div>
        <div class="field"><label>Tahun Ajaran</label><input id="bnYear" class="input" value="${escapeHTML(data.profile.year)}" /></div>
      </div>
      <div class="field"><label>Wali Kelas</label><input id="bnHome" class="input" value="${escapeHTML(data.profile.homeroom)}" /></div>
      <div class="field"><label>Motto / Subjudul Banner</label><input id="bnMotto" class="input" value="${escapeHTML(data.profile.motto)}" /></div>
      <div class="field"><label>Pengumuman Beranda</label><textarea id="bnAnn" class="textarea">${escapeHTML(data.profile.announcement)}</textarea></div>
      <div class="field">
        <label>Tempel URL Gambar Banner</label>
        <input id="bnUrl" class="input" value="${escapeHTML(data.profile.bannerUrl.startsWith("data:") ? "" : data.profile.bannerUrl)}" placeholder="https://... atau upload file di bawah" />
      </div>
      <div class="field">
        <label>Atau Upload Foto Banner dari Perangkat</label>
        <input id="bnFile" type="file" accept="image/*" class="input" />
      </div>
      <div class="field">
        <label>Posisi Fokus Banner</label>
        <select id="bnPos" class="select">
          <option value="top" ${data.profile.bannerPos === "top" ? "selected" : ""}>Atas</option>
          <option value="center" ${data.profile.bannerPos === "center" ? "selected" : ""}>Tengah</option>
          <option value="bottom" ${data.profile.bannerPos === "bottom" ? "selected" : ""}>Bawah</option>
        </select>
      </div>
      <div class="field">
        <label>Preset Cepat</label>
        <div class="banner-preset-grid">
          <button type="button" class="banner-preset" onclick="document.getElementById('bnUrl').value='assets/banner.jpg'"><img src="assets/banner.jpg" alt="Kelas pagi" /></button>
          <button type="button" class="banner-preset" onclick="document.getElementById('bnUrl').value='assets/memory-studytour.jpg'"><img src="assets/memory-studytour.jpg" alt="Study Tour" /></button>
          <button type="button" class="banner-preset" onclick="document.getElementById('bnUrl').value='assets/memory-bukber.jpg'"><img src="assets/memory-bukber.jpg" alt="Kebersamaan" /></button>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.saveBanner()">Simpan Banner</button>
      </div>
    `, true);
  }

  async function saveBanner() {
    data.profile.name = document.getElementById("bnName").value.trim() || data.profile.name;
    data.profile.initials = document.getElementById("bnInit").value.trim() || "WK";
    data.profile.school = document.getElementById("bnSchool").value.trim();
    data.profile.year = document.getElementById("bnYear").value.trim();
    data.profile.homeroom = document.getElementById("bnHome").value.trim();
    data.profile.motto = document.getElementById("bnMotto").value.trim();
    data.profile.announcement = document.getElementById("bnAnn").value.trim();
    data.profile.bannerPos = document.getElementById("bnPos").value;
    const urlVal = document.getElementById("bnUrl").value.trim();
    const fileInput = document.getElementById("bnFile");
    if (fileInput.files && fileInput.files[0]) {
      data.profile.bannerUrl = await compressImageFile(fileInput.files[0], 1400, 0.8);
    } else if (urlVal) {
      data.profile.bannerUrl = urlVal;
    }
    saveData();
    closeModal();
    render();
    toast("Banner desktop & identitas kelas diperbarui!");
  }

  function openPRModal(id = "") {
    const existing = data.homework.find((h) => h.id === id);
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">${existing ? "Edit PR" : "Tambah PR Baru"}</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field-row">
        <div class="field"><label>Mata Pelajaran</label><input id="prSub" class="input" value="${escapeHTML(existing?.subject || "")}" placeholder="Mis. Matematika" /></div>
        <div class="field"><label>Deadline</label><input id="prDue" type="date" class="input" value="${existing?.dueDate || addDaysISO(2)}" /></div>
      </div>
      <div class="field"><label>Judul PR / Tugas</label><input id="prTitle" class="input" value="${escapeHTML(existing?.title || "")}" placeholder="Mis. Latihan Bab 3 No. 1-5" /></div>
      <div class="field"><label>Detail / Instruksi</label><textarea id="prDesc" class="textarea">${escapeHTML(existing?.description || "")}</textarea></div>
      <div class="field-row">
        <div class="field">
          <label>Prioritas</label>
          <select id="prPrio" class="select">
            <option value="tinggi" ${existing?.priority === "tinggi" ? "selected" : ""}>Tinggi</option>
            <option value="sedang" ${(!existing || existing?.priority === "sedang") ? "selected" : ""}>Sedang</option>
            <option value="rendah" ${existing?.priority === "rendah" ? "selected" : ""}>Rendah</option>
          </select>
        </div>
        <div class="field">
          <label>Status Kelas</label>
          <select id="prStat" class="select">
            <option value="aktif" ${(!existing || existing?.status === "aktif") ? "selected" : ""}>Aktif</option>
            <option value="selesai" ${existing?.status === "selesai" ? "selected" : ""}>Selesai / Ditutup</option>
          </select>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.savePR('${id}')">Simpan PR</button>
      </div>
    `);
  }

  function savePR(id) {
    const subject = document.getElementById("prSub").value.trim();
    const title = document.getElementById("prTitle").value.trim();
    if (!subject || !title) return toast("Mapel dan judul PR wajib diisi!");
    const payload = {
      id: id || uid("pr"),
      subject,
      title,
      description: document.getElementById("prDesc").value.trim(),
      dueDate: document.getElementById("prDue").value || todayISO(),
      priority: document.getElementById("prPrio").value,
      status: document.getElementById("prStat").value,
      createdBy: isWali() ? "Wali Kelas" : "Pengurus"
    };
    const idx = data.homework.findIndex((h) => h.id === id);
    if (idx >= 0) data.homework[idx] = payload;
    else data.homework.unshift(payload);
    saveData();
    closeModal();
    render();
    toast(idx >= 0 ? "PR diperbarui!" : "PR baru ditambahkan!");
  }

  function openMapelModal(day = "Senin", id = "") {
    const slot = (data.schedule[day] || []).find((m) => m.id === id);
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">${slot ? "Edit Slot Mapel" : "Tambah Jadwal Mapel"}</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Hari</label>
          <select id="mpDay" class="select">
            ${DAYS.map((d) => `<option value="${d}" ${d === day ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>Jam Pelajaran</label><input id="mpTime" class="input" value="${escapeHTML(slot?.time || "07:00–08:30")}" placeholder="07:00–08:30" /></div>
      </div>
      <div class="field"><label>Mata Pelajaran</label><input id="mpSub" class="input" value="${escapeHTML(slot?.subject || "")}" placeholder="Mis. Fisika" /></div>
      <div class="field-row">
        <div class="field"><label>Guru Pengampu</label><input id="mpTeacher" class="input" value="${escapeHTML(slot?.teacher || "")}" placeholder="Mis. Bu Sinta" /></div>
        <div class="field"><label>Ruangan</label><input id="mpRoom" class="input" value="${escapeHTML(slot?.room || "R. XII-1")}" /></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.saveMapel('${day}', '${id}')">Simpan</button>
      </div>
    `);
  }

  function saveMapel(oldDay, id) {
    const newDay = document.getElementById("mpDay").value;
    const subject = document.getElementById("mpSub").value.trim();
    if (!subject) return toast("Nama mata pelajaran wajib diisi!");
    const payload = {
      id: id || uid("mp"),
      time: document.getElementById("mpTime").value.trim() || "-",
      subject,
      teacher: document.getElementById("mpTeacher").value.trim() || "-",
      room: document.getElementById("mpRoom").value.trim() || "-"
    };
    if (!data.schedule[newDay]) data.schedule[newDay] = [];
    if (id) {
      data.schedule[oldDay] = (data.schedule[oldDay] || []).filter((m) => m.id !== id);
    }
    data.schedule[newDay].push(payload);
    data.schedule[newDay].sort((a, b) => a.time.localeCompare(b.time));
    saveData();
    closeModal();
    render();
    toast("Jadwal mapel diperbarui!");
  }

  function openFundModal(id = "") {
    const f = data.funds.find((x) => x.id === id);
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">${f ? "Edit Tujuan Dana" : "Buat Tujuan Pengumpulan Dana Baru"}</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <p class="text-xs text-muted mb-3">Gunakan untuk tujuan spesifik (mis. study tour, baju kelas, bukber, kado guru, lomba) — bukan kas mingguan.</p>
      <div class="field"><label>Nama Tujuan Dana</label><input id="fnName" class="input" value="${escapeHTML(f?.name || "")}" placeholder="Mis. Study Tour Bali" /></div>
      <div class="field"><label>Deskripsi / Untuk Apa Dana Ini</label><textarea id="fnDesc" class="textarea">${escapeHTML(f?.description || "")}</textarea></div>
      <div class="field-row">
        <div class="field"><label>Target Dana (Rp)</label><input id="fnTarget" type="number" class="input" value="${f?.target || 1000000}" /></div>
        <div class="field"><label>Patokan per Siswa (Rp, opsional)</label><input id="fnPer" type="number" class="input" value="${f?.perStudent || 0}" /></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Batas Waktu</label><input id="fnDue" type="date" class="input" value="${f?.deadline || addDaysISO(14)}" /></div>
        <div class="field">
          <label>Status</label>
          <select id="fnStat" class="select">
            <option value="aktif" ${(!f || f.status === "aktif") ? "selected" : ""}>Aktif</option>
            <option value="selesai" ${f?.status === "selesai" ? "selected" : ""}>Selesai</option>
          </select>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.saveFund('${id}')">Simpan Tujuan</button>
      </div>
    `);
  }

  function saveFund(id) {
    const name = document.getElementById("fnName").value.trim();
    if (!name) return toast("Nama tujuan wajib diisi!");
    const idx = data.funds.findIndex((f) => f.id === id);
    if (idx >= 0) {
      data.funds[idx].name = name;
      data.funds[idx].description = document.getElementById("fnDesc").value.trim();
      data.funds[idx].target = Number(document.getElementById("fnTarget").value) || 0;
      data.funds[idx].perStudent = Number(document.getElementById("fnPer").value) || 0;
      data.funds[idx].deadline = document.getElementById("fnDue").value;
      data.funds[idx].status = document.getElementById("fnStat").value;
      selectedFundId = data.funds[idx].id;
    } else {
      const nf = {
        id: uid("fund"),
        name,
        description: document.getElementById("fnDesc").value.trim(),
        target: Number(document.getElementById("fnTarget").value) || 0,
        perStudent: Number(document.getElementById("fnPer").value) || 0,
        deadline: document.getElementById("fnDue").value || addDaysISO(14),
        status: document.getElementById("fnStat").value,
        transactions: [],
        paidStudents: []
      };
      data.funds.unshift(nf);
      selectedFundId = nf.id;
    }
    saveData();
    closeModal();
    render();
    toast("Tujuan dana khusus disimpan!");
  }

  function openTxModal(fundId) {
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">Catat Pemasukan / Pengeluaran</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Jenis Transaksi</label>
          <select id="txType" class="select">
            <option value="masuk">Pemasukan (+)</option>
            <option value="keluar">Pengeluaran (-)</option>
          </select>
        </div>
        <div class="field"><label>Tanggal</label><input id="txDate" type="date" class="input" value="${todayISO()}" /></div>
      </div>
      <div class="field"><label>Nominal (Rp)</label><input id="txAmt" type="number" class="input" placeholder="150000" /></div>
      <div class="field"><label>Untuk Apa / Keterangan Jelas</label><input id="txPurpose" class="input" placeholder="Mis. Beli spanduk & dekorasi / Setoran 3 siswa" /></div>
      <div class="field-row">
        <div class="field"><label>Dari / Kepada</label><input id="txParty" class="input" placeholder="Mis. Toko Jaya / Bendahara" /></div>
        <div class="field">
          <label>Metode</label>
          <select id="txMethod" class="select">
            <option>Tunai</option>
            <option>Transfer</option>
            <option>QRIS</option>
          </select>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.saveTx('${fundId}')">Simpan Transaksi</button>
      </div>
    `);
  }

  function saveTx(fundId) {
    const fund = data.funds.find((f) => f.id === fundId);
    const amount = Number(document.getElementById("txAmt").value);
    const purpose = document.getElementById("txPurpose").value.trim();
    if (!fund || !amount || amount <= 0 || !purpose) return toast("Nominal dan keterangan 'untuk apa' wajib diisi!");
    fund.transactions.push({
      id: uid("tx"),
      type: document.getElementById("txType").value,
      date: document.getElementById("txDate").value || todayISO(),
      amount,
      purpose,
      party: document.getElementById("txParty").value.trim() || "-",
      method: document.getElementById("txMethod").value
    });
    saveData();
    closeModal();
    render();
    toast("Transaksi berhasil dicatat!");
  }

  function openPiketAssignModal(day) {
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">Tambah Anggota Piket — ${day}</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field">
        <label>Pilih Siswa</label>
        <select id="pkStu" class="select">
          ${data.students.map((s) => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label>Tugas Spesifik</label><input id="pkTask" class="input" value="Menyapu" placeholder="Menyapu, Mengepel, Hapus papan, Buang sampah" /></div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.savePiketMember('${day}')">Tambahkan</button>
      </div>
    `);
  }

  function savePiketMember(day) {
    const studentId = document.getElementById("pkStu").value;
    const task = document.getElementById("pkTask").value.trim() || "Piket umum";
    if (!data.piket[day]) data.piket[day] = [];
    data.piket[day].push({ studentId, task });
    saveData();
    closeModal();
    render();
    toast(`Anggota ditambahkan ke piket ${day}!`);
  }

  function openPiketAbsenceModal(day = "", studentId = "") {
    const defDay = day || JS_DAY_MAP[new Date().getDay()] || "Senin";
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">Catat Siswa Tidak Piket</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field-row">
        <div class="field"><label>Tanggal</label><input id="paDate" type="date" class="input" value="${piketDate}" /></div>
        <div class="field">
          <label>Hari Piket</label>
          <select id="paDay" class="select">
            ${DAYS.slice(0, 5).map((d) => `<option value="${d}" ${d === defDay ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="field">
        <label>Nama Siswa</label>
        <select id="paStu" class="select">
          ${data.students.map((s) => `<option value="${s.id}" ${s.id === studentId ? "selected" : ""}>${escapeHTML(s.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label>Alasan Tidak Piket</label><input id="paReason" class="input" placeholder="Mis. Sakit, izin pulang awal, dispen OSIS, lupa..." /></div>
      <div class="field"><label>Pengganti / Tindak Lanjut (opsional)</label><input id="paRep" class="input" placeholder="Mis. Tukar piket hari Jumat" /></div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.savePiketAbsence()">Simpan Catatan</button>
      </div>
    `);
  }

  function savePiketAbsence() {
    const reason = document.getElementById("paReason").value.trim();
    if (!reason) return toast("Alasan tidak piket wajib diisi!");
    data.piketAbsences.unshift({
      id: uid("pa"),
      date: document.getElementById("paDate").value || todayISO(),
      day: document.getElementById("paDay").value,
      studentId: document.getElementById("paStu").value,
      reason,
      replacement: document.getElementById("paRep").value.trim()
    });
    saveData();
    closeModal();
    render();
    toast("Catatan tidak piket disimpan!");
  }

  function openMemoryModal(id = "") {
    const m = data.memories.find((x) => x.id === id);
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">${m ? "Edit Foto Memory" : "Tambah Foto Kenangan"}</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeModal()">Tutup</button>
      </div>
      <div class="field"><label>Caption / Judul Kenangan</label><input id="memCap" class="input" value="${escapeHTML(m?.caption || "")}" placeholder="Mis. Foto bareng habis ujian semester" /></div>
      <div class="field-row">
        <div class="field"><label>Album / Kategori</label><input id="memAlb" class="input" value="${escapeHTML(m?.album || "Keseharian")}" placeholder="Study Tour, Class Meeting, dll" /></div>
        <div class="field"><label>Tanggal</label><input id="memDate" type="date" class="input" value="${m?.date || todayISO()}" /></div>
      </div>
      <div class="field"><label>Lokasi (opsional)</label><input id="memLoc" class="input" value="${escapeHTML(m?.location || "")}" placeholder="Mis. Ruang XII MIPA 1" /></div>
      <div class="field"><label>Cerita Singkat</label><textarea id="memNote" class="textarea">${escapeHTML(m?.note || "")}</textarea></div>
      <div class="field"><label>URL Gambar</label><input id="memUrl" class="input" value="${escapeHTML(m?.url && !m.url.startsWith("data:") ? m.url : "")}" placeholder="https://... atau upload file di bawah" /></div>
      <div class="field"><label>Atau Upload Foto dari Perangkat</label><input id="memFile" type="file" accept="image/*" class="input" /></div>
      <div class="modal-foot">
        <button class="btn btn-secondary" onclick="window.__wk.closeModal()">Batal</button>
        <button class="btn btn-primary" onclick="window.__wk.saveMemory('${id}')">Simpan Foto</button>
      </div>
    `);
  }

  async function saveMemory(id) {
    const caption = document.getElementById("memCap").value.trim();
    if (!caption) return toast("Caption foto wajib diisi!");
    const fileInput = document.getElementById("memFile");
    const urlVal = document.getElementById("memUrl").value.trim();
    const existing = data.memories.find((x) => x.id === id);
    let url = urlVal || existing?.url || "";
    if (fileInput.files && fileInput.files[0]) {
      url = await compressImageFile(fileInput.files[0], 1100, 0.78);
    }
    if (!url) return toast("Upload foto atau masukkan URL gambar!");
    const payload = {
      id: id || uid("mem"),
      caption,
      album: document.getElementById("memAlb").value.trim() || "Keseharian",
      date: document.getElementById("memDate").value || todayISO(),
      location: document.getElementById("memLoc").value.trim(),
      note: document.getElementById("memNote").value.trim(),
      url
    };
    const idx = data.memories.findIndex((x) => x.id === id);
    if (idx >= 0) data.memories[idx] = payload;
    else data.memories.unshift(payload);
    saveData();
    closeModal();
    render();
    toast("Foto kenangan tersimpan!");
  }

  function openLightbox(id) {
    const idx = data.memories.findIndex((m) => m.id === id);
    if (idx < 0) return;
    lightboxIndex = idx;
    renderLightbox();
  }

  function navigateLightbox(delta) {
    if (!data.memories.length) return;
    lightboxIndex = (lightboxIndex + delta + data.memories.length) % data.memories.length;
    renderLightbox();
  }

  function renderLightbox() {
    const m = data.memories[lightboxIndex];
    if (!m) return;
    openModal(`
      <div class="modal-head">
        <h3 class="modal-title">${escapeHTML(m.caption)}</h3>
        <button class="btn btn-ghost btn-sm" onclick="window.__wk.closeLightbox()">Tutup</button>
      </div>
      <img class="lightbox-img" src="${escapeHTML(m.url)}" alt="${escapeHTML(m.caption)}" />
      <div class="flex wrap items-center justify-between gap-2 mt-3">
        <div>
          <span class="badge badge-primary">${escapeHTML(m.album)}</span>
          <span class="text-sm text-muted" style="margin-left:6px">${formatDateID(m.date)}${m.location ? ` · ${escapeHTML(m.location)}` : ""}</span>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-secondary btn-sm" onclick="window.__wk.navigateLightbox(-1)">← Sebelumnya</button>
          <button class="btn btn-secondary btn-sm" onclick="window.__wk.navigateLightbox(1)">Berikutnya →</button>
        </div>
      </div>
      ${m.note ? `<p class="text-sm text-muted mt-3" style="margin-bottom:0">${escapeHTML(m.note)}</p>` : ""}
    `, true);
  }

  // Expose API
  window.__wk = {
    go,
    closeModal,
    openAuthModal,
    submitLogin,
    openBannerModal,
    saveBanner,
    setAbsenTab: (t) => { absenTab = t; absenFilter = "semua"; render(); },
    setAbsenDate: (d) => { absenDate = d || todayISO(); render(); },
    setAbsenSearch: (q) => { absenSearch = q; render(); },
    setAbsenFilter: (f) => { absenFilter = f; render(); },
    setAttendance: (studentId, status) => {
      if (!isEditor()) return;
      if (!data.attendance[absenDate]) data.attendance[absenDate] = {};
      data.attendance[absenDate][studentId] = { ...(data.attendance[absenDate][studentId] || {}), status };
      saveData();
      render();
    },
    setAttendanceNote: (studentId, note) => {
      if (!isEditor()) return;
      if (!data.attendance[absenDate]) data.attendance[absenDate] = {};
      data.attendance[absenDate][studentId] = { status: data.attendance[absenDate][studentId]?.status || "hadir", note };
      saveData();
      toast("Catatan absen disimpan.");
    },
    toggleMsjCheck: (studentId, key) => {
      if (!isEditor()) return;
      if (!data.msj[absenDate]) data.msj[absenDate] = {};
      const cur = data.msj[absenDate][studentId] || { status: "belum", note: "", checks: {} };
      const checks = { ...(cur.checks || {}), [key]: !cur.checks?.[key] };
      const count = MSJ_ITEMS.filter((i) => checks[i.key]).length;
      const status = count === MSJ_ITEMS.length ? "lengkap" : count > 0 ? "sebagian" : "belum";
      data.msj[absenDate][studentId] = { ...cur, checks, status };
      saveData();
      render();
    },
    setMsjStatus: (studentId, status) => {
      if (!isEditor()) return;
      if (!data.msj[absenDate]) data.msj[absenDate] = {};
      const cur = data.msj[absenDate][studentId] || { note: "", checks: {} };
      data.msj[absenDate][studentId] = { ...cur, status };
      saveData();
      render();
    },
    setMsjNote: (studentId, note) => {
      if (!isEditor()) return;
      if (!data.msj[absenDate]) data.msj[absenDate] = {};
      const cur = data.msj[absenDate][studentId] || { status: "belum", checks: {} };
      data.msj[absenDate][studentId] = { ...cur, note };
      saveData();
      toast("Catatan MSJ disimpan.");
    },
    markAllDefault: () => {
      if (!isEditor()) return;
      if (absenTab === "msj") {
        if (!data.msj[absenDate]) data.msj[absenDate] = {};
        const fullChecks = {};
        MSJ_ITEMS.forEach((i) => (fullChecks[i.key] = true));
        data.students.forEach((s) => {
          data.msj[absenDate][s.id] = { ...(data.msj[absenDate][s.id] || {}), status: "lengkap", checks: { ...fullChecks } };
        });
        toast("Semua siswa ditandai MSJ Lengkap!");
      } else {
        if (!data.attendance[absenDate]) data.attendance[absenDate] = {};
        data.students.forEach((s) => {
          data.attendance[absenDate][s.id] = { ...(data.attendance[absenDate][s.id] || {}), status: "hadir" };
        });
        toast("Semua siswa ditandai Hadir!");
      }
      saveData();
      render();
    },
    exportAbsenCSV: () => {
      const header = ["Tanggal", "No", "Nama", "Status Kelas", "Catatan Kelas", "Status MSJ", "Catatan MSJ"];
      const rows = [header.join(",")];
      const dates = [...new Set([...Object.keys(data.attendance), ...Object.keys(data.msj)])].sort();
      dates.forEach((d) => {
        data.students.forEach((s) => {
          const a = data.attendance[d]?.[s.id] || {};
          const m = data.msj[d]?.[s.id] || {};
          rows.push([d, s.no, `"${s.name}"`, a.status || "", `"${(a.note || "").replace(/"/g, '""')}"`, m.status || "", `"${(m.note || "").replace(/"/g, '""')}"`].join(","));
        });
      });
      const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rekap-absen-msj-${data.profile.name.replace(/\s+/g, "-")}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast("CSV rekap absen & MSJ diunduh!");
    },
    setPrSearch: (q) => { prSearch = q; render(); },
    setPrFilter: (f) => { prFilterStatus = f; render(); },
    togglePersonalPR: (id) => {
      personalPrDone[id] = !personalPrDone[id];
      localStorage.setItem(PERSONAL_PR_KEY, JSON.stringify(personalPrDone));
      render();
    },
    openPRModal,
    savePR,
    deletePR: (id) => {
      if (!isEditor() || !confirm("Hapus PR ini?")) return;
      data.homework = data.homework.filter((h) => h.id !== id);
      saveData();
      render();
      toast("PR dihapus.");
    },
    openMapelModal,
    saveMapel,
    deleteMapel: (day, id) => {
      if (!isEditor() || !confirm("Hapus slot mapel ini?")) return;
      data.schedule[day] = (data.schedule[day] || []).filter((m) => m.id !== id);
      saveData();
      render();
      toast("Slot mapel dihapus.");
    },
    selectFund: (id) => { selectedFundId = id; render(); },
    openFundModal,
    saveFund,
    deleteFund: (id) => {
      if (!isEditor() || !confirm("Hapus tujuan dana ini beserta seluruh transaksinya?")) return;
      data.funds = data.funds.filter((f) => f.id !== id);
      selectedFundId = data.funds[0]?.id || "all";
      saveData();
      render();
      toast("Tujuan dana dihapus.");
    },
    openTxModal,
    saveTx,
    deleteTx: (fundId, txId) => {
      if (!isEditor() || !confirm("Hapus transaksi ini?")) return;
      const f = data.funds.find((x) => x.id === fundId);
      if (f) f.transactions = f.transactions.filter((t) => t.id !== txId);
      saveData();
      render();
      toast("Transaksi dihapus.");
    },
    toggleContributor: (fundId, studentId) => {
      if (!isEditor()) return;
      const f = data.funds.find((x) => x.id === fundId);
      if (!f) return;
      f.paidStudents = f.paidStudents || [];
      const i = f.paidStudents.indexOf(studentId);
      if (i >= 0) f.paidStudents.splice(i, 1);
      else f.paidStudents.push(studentId);
      saveData();
      render();
    },
    setPiketDate: (d) => { piketDate = d || todayISO(); render(); },
    openPiketAssignModal,
    savePiketMember,
    removePiketMember: (day, idx) => {
      if (!isEditor()) return;
      data.piket[day].splice(idx, 1);
      saveData();
      render();
      toast("Anggota dihapus dari jadwal piket.");
    },
    rotatePiket: () => {
      if (!isEditor()) return;
      const workDays = DAYS.slice(0, 5);
      const last = data.piket[workDays[workDays.length - 1]] || [];
      for (let i = workDays.length - 1; i > 0; i--) {
        data.piket[workDays[i]] = data.piket[workDays[i - 1]] || [];
      }
      data.piket[workDays[0]] = last;
      saveData();
      render();
      toast("Jadwal piket rutin berhasil dirotasi 1 hari!");
    },
    openPiketAbsenceModal,
    savePiketAbsence,
    deletePiketAbsence: (id) => {
      if (!isEditor()) return;
      data.piketAbsences = data.piketAbsences.filter((a) => a.id !== id);
      saveData();
      render();
      toast("Catatan tidak piket dihapus.");
    },
    setMemoryAlbum: (a) => { memoryAlbum = a; render(); },
    openMemoryModal,
    saveMemory,
    deleteMemory: (id) => {
      if (!isEditor() || !confirm("Hapus foto kenangan ini?")) return;
      data.memories = data.memories.filter((m) => m.id !== id);
      saveData();
      render();
      toast("Foto kenangan dihapus.");
    },
    openLightbox,
    navigateLightbox,
    closeLightbox: () => { lightboxIndex = -1; closeModal(); },
    addStudentPrompt: () => {
      if (!isWali()) return;
      const name = prompt("Nama lengkap siswa baru:");
      if (!name || !name.trim()) return;
      const r = prompt("Peran (Siswa / Ketua Kelas / Sekretaris / Bendahara / dll):", "Siswa") || "Siswa";
      const nextNo = Math.max(0, ...data.students.map((s) => Number(s.no) || 0)) + 1;
      data.students.push({ id: uid("s"), no: nextNo, name: name.trim(), role: r.trim() });
      saveData();
      render();
      toast("Siswa baru ditambahkan!");
    },
    deleteStudent: (id) => {
      if (!isWali() || !confirm("Hapus siswa dari daftar?")) return;
      data.students = data.students.filter((s) => s.id !== id);
      saveData();
      render();
      toast("Siswa dihapus.");
    },
    addCat: (kind) => {
      const inp = document.getElementById(kind === "msj" ? "newMsjCat" : "newAttCat");
      const label = inp.value.trim();
      if (!label) return;
      const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "_");
      const tones = ["info", "warning", "violet", "accent", "success"];
      const list = kind === "msj" ? data.msjCategories : data.attendanceCategories;
      if (list.some((c) => c.id === id)) return toast("Kategori sudah ada!");
      list.push({ id, label, tone: tones[list.length % tones.length] });
      saveData();
      render();
      toast(`Kategori "${label}" ditambahkan!`);
    },
    deleteCat: (kind, id) => {
      if (!isWali()) return;
      if (kind === "msj") data.msjCategories = data.msjCategories.filter((c) => c.id !== id);
      else data.attendanceCategories = data.attendanceCategories.filter((c) => c.id !== id);
      saveData();
      render();
      toast("Kategori dihapus.");
    },
    savePins: () => {
      if (!isWali()) return;
      const p = document.getElementById("pinPengurus").value.trim();
      const w = document.getElementById("pinWali").value.trim();
      if (!p || !w) return toast("PIN tidak boleh kosong!");
      data.pins.pengurus = p;
      data.pins.wali = w;
      saveData();
      toast("PIN Pengurus & Wali Kelas diperbarui!");
    },
    exportJSON: () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `backup-webkelas-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast("File backup JSON diunduh!");
    },
    importJSON: (input) => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed.profile || !parsed.students) throw new Error("invalid");
          data = parsed;
          saveData();
          render();
          toast("Data berhasil diimpor!");
        } catch {
          toast("Format JSON tidak valid.");
        }
      };
      reader.readAsText(file);
    },
    resetDemo: () => {
      if (!confirm("Reset semua data ke contoh awal? Perubahan lokal akan hilang.")) return;
      data = defaultData();
      saveData();
      render();
      toast("Data dikembalikan ke contoh awal.");
    }
  };

  // Init
  updateBadges();
  render();
})();
