new Vue({
    el: '#stokApp',
    data: {
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        
        stok: [
            {
                kode: "EKMA4116",
                judul: "Pengantar Manajemen",
                kategori: "MK Wajib",
                upbjj: "Jakarta",
                lokasiRak: "R1-A3",
                harga: 65000,
                qty: 28,
                safety: 20,
                catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
            },
            {
                kode: "EKMA4115",
                judul: "Pengantar Akuntansi",
                kategori: "MK Wajib",
                upbjj: "Jakarta",
                lokasiRak: "R1-A4",
                harga: 60000,
                qty: 7,
                safety: 15,
                catatanHTML: "<strong>Cover baru</strong>"
            },
            {
                kode: "BIOL4201",
                judul: "Biologi Umum (Praktikum)",
                kategori: "Praktikum",
                upbjj: "Surabaya",
                lokasiRak: "R3-B2",
                harga: 80000,
                qty: 12,
                safety: 10,
                catatanHTML: "Test Stok Praktikum"
            },
            {
                kode: "FISIP4001",
                judul: "Dasar-Dasar Sosiologi",
                kategori: "MK Pilihan",
                upbjj: "Makassar",
                lokasiRak: "R2-C1",
                harga: 55000,
                qty: 0,
                safety: 8,
                catatanHTML: "Stok Habis, segera restock"
            }
        ],

        // Input data binding formulir
        formInput: {
            kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0
        },
        errors: {},

        // Model Penyaringan & Pengurutan
        filterUPBJJ: '',
        filterKategori: '',
        filterCriticalOnly: false,
        sortBy: 'judul'
    },

    // PERINTAH WATCHER (MINIMAL 2 BUAH UNTUK MEMENUHI INDIKATOR CAPAIAN 1.5)
    watch: {
        // Watcher 1: Mereset filter kategori secara otomatis apabila pilihan wilayah UPBJJ diubah
        filterUPBJJ: function(newValue, oldValue) {
            this.filterKategori = ''; 
            console.log(`Log Event: ubah filter wilayah dari ${oldValue} menjadi ${newValue}`);
        },
        // Watcher 2: Memantau kondisi checkbox reorder kritis untuk keamanan data
        filterCriticalOnly: function(isTrue) {
            if(isTrue) {
                console.log("Peringatan: Pengguna sedang memantau stok kritis (< safety & stok = 0)");
            }
        }
    },

    // COMPUTED PROPERTY: Memproses Manipulasi Data Tanpa Mengubah Array Asli & Tanpa Recompute Redundancy
    computed: {
        dataProsesstok: function() {
            let produkHasil = [...this.stok];

            // A. Filter berdasarkan UPBJJ
            if (this.filterUPBJJ) {
                produkHasil = produkHasil.filter(item => item.upbjj === this.filterUPBJJ);
            }

            // B. Filter berdasarkan Kategori
            if (this.filterKategori) {
                produkHasil = produkHasil.filter(item => item.kategori === this.filterKategori);
            }

            // C. Filter Kritis (qty < safety ATAU qty == 0)
            if (this.filterCriticalOnly) {
                produkHasil = produkHasil.filter(item => item.qty < item.safety || item.qty === 0);
            }

            // D. Pengurutan Data (Sorting)
            produkHasil.sort((a, b) => {
                if (this.sortBy === 'qty' || this.sortBy === 'harga') {
                    return a[this.sortBy] - b[this.sortBy];
                } else {
                    return a.judul.localeCompare(b.judul);
                }
            });

            return produkHasil;
        }
    },

    methods: {
        // Mengubah nilai stok secara langsung (+/-) via Tombol Aksi
        ubahStok: function(kode, jumlah) {
            const index = this.stok.findIndex(item => item.kode === kode);
            if (index !== -1) {
                let stokBaru = this.stok[index].qty + jumlah;
                this.stok[index].qty = stokBaru < 0 ? 0 : stokBaru;
            }
        },

        // Mengosongkan isian instrumen filter ke kondisi bawaan
        resetSemuaFilter: function() {
            this.filterUPBJJ = '';
            this.filterKategori = '';
            this.filterCriticalOnly = false;
            this.sortBy = 'judul';
        },

        // Validasi form manual & Push Record baru ke dalam array lokal
        tambahData: function() {
            this.errors = {};
            
            if (!this.formInput.kode) this.errors.kode = "Kode MK wajib diisi.";
            if (!this.formInput.judul) this.errors.judul = "Judul MK wajib diisi.";
            if (!this.formInput.kategori) this.errors.kategori = "Pilih kategori.";
            if (!this.formInput.upbjj) this.errors.upbjj = "Pilih UPBJJ tujuan.";
            if (!this.formInput.lokasiRak) this.errors.lokasiRak = "Tentukan posisi rak.";
            if (this.formInput.harga <= 0) this.errors.harga = "Harga harus di atas Rp 0.";

            // Jika form tervalidasi bersih tanpa error
            if (Object.keys(this.errors).length === 0) {
                this.stok.push({
                    kode: this.formInput.kode.toUpperCase(),
                    judul: this.formInput.judul,
                    kategori: this.formInput.kategori,
                    upbjj: this.formInput.upbjj,
                    lokasiRak: this.formInput.lokasiRak.toUpperCase(),
                    harga: this.formInput.harga,
                    qty: this.formInput.qty || 0,
                    safety: this.formInput.safety || 0,
                    catatanHTML: "<span>Data Input Mandiri</span>"
                });

                // Reset formulir kembali kosong
                this.formInput = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0 };
                alert("Data modul baru berhasil tersimpan ke sistem Vue!");
            }
        }
    }
});