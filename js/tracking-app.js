new Vue({
    el: '#trackingApp',
    data: {
        pengirimanList: [
            { kode: "REG", nama: "JNE Regular (3-5 hari)" },
            { kode: "EXP", nama: "JNE Express (1-2 hari)" },
            { kode: "JNT", nama: "JNT Express (1 hari)" }
        ],
        paket: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
        ],
        
        // Data awal daftar pelacakan DO (Key value pairing)
        daftarTracking: {
            "DO2025-001": {
                nim: "123456789",
                nama: "Rina Wulandari",
                status: "Dalam Perjalanan",
                ekspedisi: "JNE Regular (3-5 hari)",
                paketBahanAjar: "PAKET-UT-001",
                tanggalKirim: "2025-05-10",
                totalHarga: 120000
            },
            "DO2025-002": {
                nim: "053479921",
                nama: "Muhammad Lukmanulhakim",
                status: "Sedang di packing",
                ekspedisi: "JNT Express (1 hari)",
                paketBahanAjar: "PAKET-UT-001",
                tanggalKirim: "2025-05-10",
                totalHarga: 120000
            }
        },

        // Model formulir input DO
        formDO: {
            nim: '',
            nama: '',
            ekspedisi: '',
            paketKode: '',
            tanggalKirim: ''
        },
        errors: {}
    },

    created() {
        // Otomatis menetapkan tanggal lokal hari ini saat aplikasi dimuat
        const hariIni = new Date();
        const yyyy = hariIni.getFullYear();
        const mm = String(hariIni.getMonth() + 1).padStart(2, '0');
        const dd = String(hariIni.getDate()).padStart(2, '0');
        this.formDO.tanggalKirim = `${yyyy}-${mm}-${dd}`;
    },

    computed: {
        // GENERATOR KODE DO OTOMATIS BERDASARKAN SEQUENCE NUMBER
        generateNoDOAuto: function() {
            const tahunSekarang = new Date().getFullYear();
            const keys = Object.keys(this.daftarTracking);
            
            // Mencari nomor urutan tertinggi yang sudah terdaftar
            let maxSequence = 0;
            keys.forEach(key => {
                if (key.startsWith(`DO${tahunSekarang}-`)) {
                    const seqStr = key.split('-')[1];
                    const seqNum = parseInt(seqStr, 10);
                    if (seqNum > maxSequence) {
                        maxSequence = seqNum;
                    }
                }
            });

            const nextSequence = maxSequence + 1;
            // PadStart digunakan untuk mengubah angka '2' menjadi string urutan '002'
            const formattedSeq = String(nextSequence).padStart(3, '0');
            return `DO${tahunSekarang}-${formattedSeq}`;
        },

        // Memantau detail isi buku dan harga berdasarkan kode drop-down select paket
        infoPaketTerpilih: function() {
            if (!this.formDO.paketKode) return null;
            return this.paket.find(p => p.kode === this.formDO.paketKode);
        }
    },

    methods: {
        // Validasi dan simpan record baru
        prosesSimpanDO: function() {
            this.errors = {};

            if (!this.formDO.nim) this.errors.nim = "NIM mahasiswa wajib diisi.";
            if (!this.formDO.nama) this.errors.nama = "Nama lengkap wajib diisi.";
            if (!this.formDO.ekspedisi) this.errors.ekspedisi = "Silakan tentukan jenis layanan ekspedisi.";
            if (!this.formDO.paketKode) this.errors.paketKode = "Harap tentukan pilihan paket buku.";

            if (Object.keys(this.errors).length === 0) {
                const noDOBaru = this.generateNoDOAuto;
                
                // Menggunakan Vue.set atau re-assignment agar bersifat reaktif terhadap penambahan properti objek
                this.$set(this.daftarTracking, noDOBaru, {
                    nim: this.formDO.nim,
                    nama: this.formDO.nama,
                    status: "Manifest Baru (Gudang UT)",
                    ekspedisi: this.formDO.ekspedisi,
                    paketBahanAjar: this.formDO.paketKode,
                    tanggalKirim: this.formDO.tanggalKirim,
                    totalHarga: this.infoPaketTerpilih.harga
                });

                // Bersihkan form (kecuali tanggal kirim default)
                this.formDO.nim = '';
                this.formDO.nama = '';
                this.formDO.ekspedisi = '';
                this.formDO.paketKode = '';
                
                alert(`Pengiriman Berhasil Didata! Nomor Resi DO Anda: ${noDOBaru}`);
            }
        }
    }
});