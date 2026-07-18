/**
 * Portfolio Contact Form - Erling Haaland
 * Fitur: Validasi regex, loading indicator, fetch ke mock API, DOM manipulation
 */

document.addEventListener('DOMContentLoaded', function () {
    // ========== DOM Selection ==========
    const contactForm = document.getElementById('contact-form');
    const inputNama = document.getElementById('nama');
    const inputEmail = document.getElementById('email');
    const inputSubjek = document.getElementById('subjek');
    const inputPesan = document.getElementById('pesan');
    const btnKirim = document.getElementById('btn-kirim');
    const btnText = btnKirim.querySelector('.btn-text');
    const btnLoading = btnKirim.querySelector('.btn-loading');
    const statusMessage = document.getElementById('status-message');

    // ========== Helper Functions ==========

    /**
     * Validasi email menggunakan Regex
     * @param {string} email
     * @returns {boolean}
     */
    function validasiEmail(email) {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regexEmail.test(email);
    }

    /**
     * Tampilkan status pesan ke elemen #status-message
     * @param {string} pesan - teks yang akan ditampilkan
     * @param {string} tipe - 'success' atau 'error'
     */
    function tampilkanStatus(pesan, tipe) {
        // Reset class
        statusMessage.className = 'status-message visible ' + tipe;
        // Update teks menggunakan textContent (bukan innerHTML untuk keamanan)
        statusMessage.textContent = pesan;
    }

    /**
     * Sembunyikan status pesan
     */
    function sembunyikanStatus() {
        statusMessage.className = 'status-message';
        statusMessage.textContent = '';
    }

    /**
     * Aktifkan / nonaktifkan loading pada tombol
     * @param {boolean} sedangLoading
     */
    function setLoading(sedangLoading) {
        if (sedangLoading) {
            btnKirim.disabled = true;
            btnText.classList.add('hidden');
            btnLoading.classList.remove('hidden');
        } else {
            btnKirim.disabled = false;
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
        }
    }

    // ========== Event Handling ==========

    contactForm.addEventListener('submit', function (event) {
        // Mencegah page refresh (pengiriman data asinkron)
        event.preventDefault();

        // Sembunyikan status lama
        sembunyikanStatus();

        // 1. Ambil nilai dari input form (bukan hardcoded)
        const nama = inputNama.value.trim();
        const email = inputEmail.value.trim();
        const subjek = inputSubjek.value.trim();
        const pesan = inputPesan.value.trim();

        // 2. Validasi kustom dengan Regex (email wajib valid)
        if (!validasiEmail(email)) {
            tampilkanStatus('Email tidak valid! Pastikan format email Anda benar (contoh: nama@domain.com).', 'error');
            inputEmail.focus();
            return;
        }

        // 3. Tampilkan efek loading pada tombol
        setLoading(true);

        // 4. Siapkan payload untuk dikirim
        const dataKontak = {
            nama: nama,
            email: email,
            subjek: subjek,
            pesan: pesan,
            timestamp: new Date().toISOString()
        };

        // 5. Simulasi pengiriman email menggunakan fetch() ke mock API (JSONPlaceholder)
        //    JSONPlaceholder menyediakan endpoint /posts yang menerima POST
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dataKontak)
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Gagal mengirim pesan. Status: ' + response.status);
            }
            return response.json();
        })
        .then(function (data) {
            // Berhasil
            console.log('Response dari server:', data);

            // DOM Manipulation: update tampilan dengan pesan sukses tanpa reload
            tampilkanStatus(
                'Pesan berhasil dikirim! Terima kasih, ' + nama + '. Saya akan menghubungi Anda segera.',
                'success'
            );

            // Reset form setelah sukses
            contactForm.reset();
        })
        .catch(function (error) {
            // Gagal
            console.error('Error:', error);
            tampilkanStatus(
                'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi nanti.',
                'error'
            );
        })
        .finally(function () {
            // Matikan efek loading
            setLoading(false);
        });
    });

    // Sembunyikan status jika user mulai mengetik ulang
    [inputNama, inputEmail, inputSubjek, inputPesan].forEach(function (input) {
        input.addEventListener('input', function () {
            if (statusMessage.classList.contains('visible')) {
                sembunyikanStatus();
            }
        });
    });
});
