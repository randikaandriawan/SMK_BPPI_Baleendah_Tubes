const hamburgerBtn = document.getElementById("hamburgerBtn");
const mainNav = document.getElementById("mainNav");

if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("is-open");
        hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            mainNav.classList.remove("is-open");
            hamburgerBtn.setAttribute("aria-expanded", "false");
        });
    });
}

const lmsForm = document.getElementById("lmsForm");
if (lmsForm) {
    lmsForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const user = document.getElementById("username").value.trim();
        if (user) {
            localStorage.setItem("lmsUser", user);
        } else {
            localStorage.removeItem("lmsUser");
        }
        window.location.href = "lms-murid.html";
    });
}

document.querySelectorAll(".btn-logout").forEach(function (btn) {
    btn.addEventListener("click", function () {
        localStorage.removeItem("lmsUser");
    });
});

const lmsData = {
    TKJ: {
        nama: "TKJ",
        deskripsi: "Teknik Komputer dan Jaringan",
        mapel: "Administrasi Infrastruktur Jaringan",
        guru: "Bpk. Dedi Kurniawan, S.Kom.",
        pertemuan: [
            {
                judul: "Pertemuan 1 — Dasar Jaringan & VLAN",
                bahan: "Membahas pemisahan broadcast domain pada switch menggunakan VLAN dan pengaturan port akses.",
                poin: "Catatan: Pastikan perangkat berada pada VLAN yang sama sebelum melakukan uji ping.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Modul VLAN (Google Drive)",
                tugasJudul: "Praktik Membuat 2 VLAN di Switch",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Fungsi utama VLAN pada switch adalah...",
                        opsi: ["Membagi jaringan logis (broadcast domain)", "Mengganti kabel LAN menjadi nirkabel", "Menghapus alamat IP"],
                        benar: 0
                    },
                    {
                        tanya: "2. Perintah dasar untuk mengecek konektivitas antar-perangkat adalah...",
                        opsi: ["ping", "mkdir", "chmod"],
                        benar: 0
                    }
                ],
                hadir: "Hadir"
            },
            {
                judul: "Pertemuan 2 — Trunking & Antar-VLAN",
                bahan: "Pengaturan port trunk 802.1Q untuk membawa lalu lintas beberapa VLAN antar-perangkat.",
                poin: "Catatan: Port trunk dapat melewatkan lebih dari satu ID VLAN.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Slide Trunking (Google Drive)",
                tugasJudul: "Laporan & Topologi Trunking",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Standar penandaan frame pada link trunk umumnya memakai...",
                        opsi: ["IEEE 802.1Q", "RJ45 Cat5", "HTTP"],
                        benar: 0
                    },
                    {
                        tanya: "2. Trunking paling sering dipakai untuk menghubungkan...",
                        opsi: ["Switch ke switch atau switch ke router", "Mouse ke monitor", "Keyboard ke USB hub"],
                        benar: 0
                    }
                ],
                hadir: "Izin"
            },
            {
                judul: "Pertemuan 3 — Routing Dasar",
                bahan: "Pengenalan rute statis dan tabel routing untuk menghubungkan jaringan yang berbeda.",
                poin: "Catatan: Cek IP gateway dan subnet mask pada tiap segmen jaringan.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Panduan Routing (Google Drive)",
                tugasJudul: "Topologi Routing 2 Router",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Tabel routing digunakan perangkat jaringan untuk...",
                        opsi: ["Menentukan jalur paket ke jaringan tujuan", "Mencetak dokumen", "Memutar audio"],
                        benar: 0
                    },
                    {
                        tanya: "2. Rute statis ditambahkan secara...",
                        opsi: ["Manual oleh administrator", "Otomatis tanpa aturan", "Acak tiap detik"],
                        benar: 0
                    }
                ],
                hadir: "Belum Tercatat"
            }
        ]
    },
    PPLG: {
        nama: "PPLG",
        deskripsi: "Pengembangan Perangkat Lunak dan Gim",
        mapel: "Pemrograman Web",
        guru: "Ibu Rina Marlina, S.T.",
        pertemuan: [
            {
                judul: "Pertemuan 1 — Struktur Dasar HTML & CSS",
                bahan: "Menyusun kerangka halaman dengan HTML5 dan mengatur tampilan menggunakan CSS.",
                poin: "Catatan: Gunakan nama class yang jelas agar mudah dirawat.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Modul HTML & CSS (Google Drive)",
                tugasJudul: "File Halaman Profil Sederhana",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Properti CSS untuk mengatur jarak di dalam kotak elemen adalah...",
                        opsi: ["padding", "font-style", "text-align"],
                        benar: 0
                    },
                    {
                        tanya: "2. Tag untuk menghubungkan file CSS eksternal di HTML adalah...",
                        opsi: [
                            "1. (link rel=\"stylesheet\" href=\"style.css\")",
                            "2. (style src=\"style.css\" /style)",
                            "3. (script src=\"style.css\" /script)"
                        ],
                        benar: 0
                    }
                ],
                hadir: "Hadir"
            },
            {
                judul: "Pertemuan 2 — Interaksi DOM dengan JavaScript",
                bahan: "Mengambil elemen halaman dan merespons klik tombol dengan event listener.",
                poin: "Catatan: Pastikan ID atau class pada HTML sesuai dengan selector di JS.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Catatan JavaScript (Google Drive)",
                tugasJudul: "Tugas Interaksi Tombol JS",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Fungsi untuk mengambil elemen berdasarkan ID di JS adalah...",
                        opsi: ["document.getElementById()", "Math.floor()", "alert.close()"],
                        benar: 0
                    },
                    {
                        tanya: "2. Event yang dijalankan saat tombol diklik adalah...",
                        opsi: ["click", "resize", "submit-off"],
                        benar: 0
                    }
                ],
                hadir: "Belum Tercatat"
            }
        ]
    },
    AKL: {
        nama: "AKL",
        deskripsi: "Akuntansi dan Keuangan Lembaga",
        mapel: "Akuntansi Keuangan",
        guru: "Ibu Ratna Sari, S.E.",
        pertemuan: [
            {
                judul: "Pertemuan 1 — Persamaan Dasar Akuntansi",
                bahan: "Memahami hubungan Aset, Kewajiban, dan Ekuitas dalam pencatatan transaksi.",
                poin: "Catatan: Aset selalu sama dengan Kewajiban ditambah Ekuitas.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Modul Persamaan Akuntansi (Google Drive)",
                tugasJudul: "Latihan Persamaan Dasar Akuntansi",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Rumus persamaan dasar akuntansi yang tepat adalah...",
                        opsi: ["Aset = Kewajiban + Ekuitas", "Kas = Modal - Utang", "Pendapatan = Beban"],
                        benar: 0
                    },
                    {
                        tanya: "2. Pembelian peralatan secara tunai memengaruhi...",
                        opsi: ["Kas berkurang dan peralatan bertambah", "Utang bertambah dan kas naik", "Modal hilang seluruhnya"],
                        benar: 0
                    }
                ],
                hadir: "Hadir"
            },
            {
                judul: "Pertemuan 2 — Jurnal Umum",
                bahan: "Mencatat transaksi secara kronologis ke sisi debit dan kredit.",
                poin: "Catatan: Total debit dan kredit harus seimbang pada setiap transaksi.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Lembar Kerja Jurnal Umum (Google Drive)",
                tugasJudul: "Tugas Jurnal Umum Perusahaan Jasa",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Pencatatan transaksi berdasarkan urutan tanggal dilakukan di...",
                        opsi: ["Jurnal Umum", "Buku Kas Kecil", "Neraca Saldo"],
                        benar: 0
                    },
                    {
                        tanya: "2. Dalam pencatatan jurnal, keseimbangan antara debit dan kredit disebut...",
                        opsi: ["Balance / seimbang", "Defisit", "Diskon"],
                        benar: 0
                    }
                ],
                hadir: "Belum Tercatat"
            }
        ]
    },
    Axioo: {
        nama: "Axioo",
        deskripsi: "Kelas Industri Axioo",
        mapel: "Perangkat & Jaringan Kelas Industri",
        guru: "Bpk. Hendra Wijaya, S.Pd.",
        pertemuan: [
            {
                judul: "Pertemuan 1 — Perawatan & Diagnosa Perangkat",
                bahan: "Pengecekan kondisi perangkat keras, kebersihan komponen, dan keselamatan kerja.",
                poin: "Catatan: Matikan daya dan lepaskan kabel sebelum pemeriksaan fisik.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka SOP Perawatan Perangkat (Google Drive)",
                tugasJudul: "Checklist Diagnosa Perangkat",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Langkah awal sebelum membongkar perangkat keras adalah...",
                        opsi: ["Memastikan perangkat mati dan aman dari listrik", "Menyiram air", "Menekan semua tombol"],
                        benar: 0
                    },
                    {
                        tanya: "2. Tujuan dokumentasi hasil diagnosa adalah...",
                        opsi: ["Mencatat kondisi awal dan tindakan perbaikan", "Menghapus data sistem", "Mempercepat panas"],
                        benar: 0
                    }
                ],
                hadir: "Hadir"
            },
            {
                judul: "Pertemuan 2 — Konfigurasi Jaringan Praktik",
                bahan: "Pengaturan alamat IP lokal, pengujian koneksi, dan dokumentasi praktik.",
                poin: "Catatan: Simpan hasil pengujian koneksi sebagai bukti praktik.",
                fileUrl: "https://drive.google.com/",
                fileLabel: "Buka Panduan Praktik Jaringan (Google Drive)",
                tugasJudul: "Dokumentasi Uji Koneksi Jaringan",
                statusTugas: "Belum Dikumpul",
                namaFileTugas: "",
                soalList: [
                    {
                        tanya: "1. Perintah dasar untuk mengecek keterjangkauan host di jaringan adalah...",
                        opsi: ["ping", "copy", "rename"],
                        benar: 0
                    },
                    {
                        tanya: "2. Alamat IP digunakan untuk...",
                        opsi: ["Mengidentifikasi perangkat di jaringan", "Mengatur kecerahan layar", "Mengganti keyboard"],
                        benar: 0
                    }
                ],
                hadir: "Belum Tercatat"
            }
        ]
    }
};

const muridApp = document.getElementById("muridApp");
if (muridApp) {
    const savedUser = localStorage.getItem("lmsUser");
    const defaultName = document.querySelector(".lms-nav-right").getAttribute("data-default-name") || "Murid";
    const namaTampil = savedUser || defaultName;

    document.getElementById("headerUserName").textContent = namaTampil;
    document.getElementById("sapaanUser").textContent = "Selamat datang, " + namaTampil + " — Pilih jurusan untuk memulai belajar";

    let jurusanAktif = null;
    let pertemuanIndex = 0;
    let tabAktif = "bahan";

    const stepJurusan = document.getElementById("stepJurusan");
    const stepMapel = document.getElementById("stepMapel");
    const stepFitur = document.getElementById("stepFitur");
    const gridJurusan = document.getElementById("gridJurusan");

    Object.keys(lmsData).forEach(function (kode) {
        const item = lmsData[kode];
        const card = document.createElement("div");
        card.className = "info-box jurusan-card";
        card.innerHTML =
            "<h4>" + item.nama + "</h4>" +
            "<p>" + item.deskripsi + "</p>" +
            "<p class='lms-subtext'>Mapel contoh: <strong>" + item.mapel + "</strong></p>" +
            "<button type='button' class='btn-aksi'>Pilih " + item.nama + "</button>";

        card.querySelector("button").addEventListener("click", function () {
            jurusanAktif = kode;
            pertemuanIndex = 0;
            tampilkanMapelDanPertemuan();
        });
        gridJurusan.appendChild(card);
    });

    document.getElementById("btnKembaliJurusan").addEventListener("click", function () {
        jurusanAktif = null;
        stepMapel.hidden = true;
        stepFitur.hidden = true;
        stepJurusan.hidden = false;
    });

    function tampilkanMapelDanPertemuan() {
        const dataJurusan = lmsData[jurusanAktif];
        stepJurusan.hidden = true;
        stepMapel.hidden = false;
        stepFitur.hidden = false;

        document.getElementById("judulMapel").textContent = dataJurusan.nama + " — " + dataJurusan.mapel;
        document.getElementById("infoGuruMapel").textContent = "Pengampu: " + dataJurusan.guru;

        const barPertemuan = document.getElementById("daftarPertemuan");
        barPertemuan.innerHTML = "";

        dataJurusan.pertemuan.forEach(function (_, idx) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn-filter" + (idx === pertemuanIndex ? " active" : "");
            btn.textContent = "Pertemuan " + (idx + 1);
            btn.addEventListener("click", function () {
                pertemuanIndex = idx;
                tampilkanMapelDanPertemuan();
            });
            barPertemuan.appendChild(btn);
        });

        renderDetailPertemuan();
    }

    function renderDetailPertemuan() {
        const dataJurusan = lmsData[jurusanAktif];
        const p = dataJurusan.pertemuan[pertemuanIndex];

        document.getElementById("judulPertemuan").textContent = p.judul;
        document.getElementById("isiBahanAjar").textContent = p.bahan;
        document.getElementById("poinBahanAjar").textContent = p.poin;

        const linkFile = document.getElementById("linkFileBahan");
        linkFile.href = p.fileUrl;
        linkFile.textContent = p.fileLabel;

        renderTugas(p);
        renderEvaluasi(p);
        renderKehadiran(dataJurusan);
        aktifkanTab(tabAktif);
    }

    function renderTugas(p) {
        const selesai = p.statusTugas === "Selesai";
        const badgeClass = selesai ? "badge-done" : "badge-pending";
        const infoFile = p.namaFileTugas ? "<div class='lms-subtext'>File terkirim: <strong>" + p.namaFileTugas + "</strong></div>" : "";

        document.getElementById("kontenTugas").innerHTML =
            "<p><strong>" + p.tugasJudul + "</strong> — <span class='status-label " + badgeClass + "'>" + p.statusTugas + "</span></p>" +
            infoFile +
            "<form id='formUploadTugas' class='upload-tugas-form'>" +
            "<input type='file' id='inputFileTugas' class='input-file-tugas'" + (selesai ? " disabled" : "") + ">" +
            "<button type='submit' class='btn-aksi'" + (selesai ? " disabled" : "") + ">" + (selesai ? "Sudah Dikirim" : "Kirim Tugas") + "</button>" +
            "</form>";

        const formUpload = document.getElementById("formUploadTugas");
        if (formUpload && !selesai) {
            formUpload.addEventListener("submit", function (e) {
                e.preventDefault();
                const fileInput = document.getElementById("inputFileTugas");
                if (!fileInput.files[0]) {
                    fileInput.click();
                    return;
                }
                p.namaFileTugas = fileInput.files[0].name;
                p.statusTugas = "Selesai";
                renderTugas(p);
            });
        }
    }

    function renderEvaluasi(p) {
        const wadah = document.getElementById("daftarSoalEval");
        const hasilBox = document.getElementById("hasilEvaluasi");
        hasilBox.hidden = true;
        wadah.innerHTML = "";

        p.soalList.forEach(function (item, sIdx) {
            let opsiHtml = "";
            item.opsi.forEach(function (teksOpsi, oIdx) {
                opsiHtml +=
                    "<label class='opsi-item'>" +
                    "<input type='radio' name='soal_" + sIdx + "' value='" + oIdx + "'> " +
                    "<span>" + teksOpsi + "</span>" +
                    "</label>";
            });
            wadah.innerHTML += "<div class='soal-blok'><p class='soal-teks'><strong>" + item.tanya + "</strong></p><div class='opsi-list'>" + opsiHtml + "</div></div>";
        });

        document.getElementById("btnCekEvaluasi").onclick = function () {
            let benar = 0;
            p.soalList.forEach(function (item, sIdx) {
                const dipilih = document.querySelector("input[name='soal_" + sIdx + "']:checked");
                if (dipilih && parseInt(dipilih.value, 10) === item.benar) {
                    benar += 1;
                }
            });
            const skor = Math.round((benar / p.soalList.length) * 100);
            hasilBox.textContent = "Benar " + benar + " dari " + p.soalList.length + " soal — Nilai Evaluasi: " + skor;
            hasilBox.hidden = false;
        };
    }

    function renderKehadiran(dataJurusan) {
        const tabel = document.getElementById("tabelKehadiran");
        tabel.innerHTML = "";

        let hadirCount = 0;
        dataJurusan.pertemuan.forEach(function (item, idx) {
            const isHadir = item.hadir === "Hadir";
            if (isHadir) hadirCount += 1;
            const badgeClass = isHadir ? "badge-done" : "badge-pending";
            tabel.innerHTML +=
                "<tr><th>Pertemuan " + (idx + 1) + "</th><td>" + item.judul + "</td><td><span class='status-label " + badgeClass + "'>" + item.hadir + "</span></td></tr>";
        });

        const persen = Math.round((hadirCount / dataJurusan.pertemuan.length) * 100);
        document.getElementById("ringkasanKehadiran").textContent =
            "Transkrip Kehadiran " + dataJurusan.nama + " (direkap oleh " + dataJurusan.guru + "): Hadir " +
            hadirCount + " dari " + dataJurusan.pertemuan.length + " pertemuan (" + persen + "%).";
    }

    function aktifkanTab(namaTab) {
        tabAktif = namaTab;
        document.querySelectorAll("#tabFitur .btn-filter").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-tab") === namaTab);
        });
        document.querySelectorAll(".fitur-box").forEach(function (box) {
            box.hidden = box.getAttribute("data-fitur") !== namaTab;
        });
    }

    document.querySelectorAll("#tabFitur .btn-filter").forEach(function (btn) {
        btn.addEventListener("click", function () {
            aktifkanTab(btn.getAttribute("data-tab"));
        });
    });
}