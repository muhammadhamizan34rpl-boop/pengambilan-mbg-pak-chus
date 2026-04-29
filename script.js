// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mockup QR Scan Interaction
// This simulates scanning a QR code and changing the status of the meal pickup
document.addEventListener('DOMContentLoaded', () => {
    const scannerCard = document.querySelector('.scanner-card');
    const statusBadge = document.getElementById('status-badge');
    
    // Simulate a scan every 5 seconds for demonstration purposes
    setInterval(() => {
        // Change to "Sudah Diambil" (Already Picked Up)
        statusBadge.className = 'status-badge status-sudah';
        statusBadge.innerHTML = '<i class="fa-solid fa-check-double"></i> Sudah Diambil';
        scannerCard.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.4)';
        
        // Reset back to "Belum Diambil" after 3 seconds to loop the demo
        setTimeout(() => {
            statusBadge.className = 'status-badge status-belum';
            statusBadge.innerHTML = '<i class="fa-solid fa-clock"></i> Belum Diambil';
            scannerCard.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.07)';
        }, 3000);
        
    }, 5000);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for navbar
                behavior: 'smooth'
            });
        }
    });
});

// Login Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const closeBtn = document.querySelector('.close-btn');
    const loginForm = document.getElementById('loginForm');

    // Open Modal
    loginBtn.addEventListener('click', () => {
        modal.classList.add('show');
    });

    // Close Modal
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // Close Modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Handle Mock Login Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        
        // Simulate a login process
        loginBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
        
        setTimeout(() => {
            modal.classList.remove('show');
            loginBtn.innerHTML = `<i class="fa-solid fa-user"></i> ${username.substring(0, 5)}...`;
            loginBtn.classList.remove('btn-secondary');
            loginBtn.classList.add('btn-primary');
            alert(`Berhasil login dengan ID: ${username}. Selamat datang di MBG Connect!`);
            loginForm.reset();
        }, 1500);
    });
});

// Menu Data & Logic
const menuData = {
    1: { // Senin
        dayName: "Senin",
        visual: "🍱",
        mainCourse: "Nasi Putih, Ayam Goreng Lengkuas",
        sideDish: "Tempe Mendoan, Tumis Buncis",
        snack: "Buah Pisang, Susu UHT",
        nutrition: {
            kalori: "650 kkal",
            protein: "35g",
            karbo: "80g"
        }
    },
    2: { // Selasa
        dayName: "Selasa",
        visual: "🍲",
        mainCourse: "Nasi Merah, Ikan Bakar Madu",
        sideDish: "Tahu Goreng, Sayur Sop Bening",
        snack: "Buah Pepaya, Yoghurt",
        nutrition: {
            kalori: "600 kkal",
            protein: "40g",
            karbo: "70g"
        }
    },
    3: { // Rabu
        dayName: "Rabu",
        visual: "🍛",
        mainCourse: "Nasi Putih, Semur Daging",
        sideDish: "Perkedel Kentang, Cah Brokoli",
        snack: "Buah Semangka, Susu Kedelai",
        nutrition: {
            kalori: "700 kkal",
            protein: "38g",
            karbo: "85g"
        }
    },
    4: { // Kamis
        dayName: "Kamis",
        visual: "🍲",
        mainCourse: "Nasi Kuning, Ayam Suwir Bumbu Rujak",
        sideDish: "Telur Dadar Iris, Orek Tempe Kacang",
        snack: "Buah Jeruk, Jus Jambu",
        nutrition: {
            kalori: "680 kkal",
            protein: "32g",
            karbo: "90g"
        }
    },
    5: { // Jumat
        dayName: "Jumat",
        visual: "🍜",
        mainCourse: "Nasi Putih, Lele Goreng Kremes",
        sideDish: "Tahu Isi Sayur, Sayur Asem",
        snack: "Melon, Susu UHT",
        nutrition: {
            kalori: "620 kkal",
            protein: "36g",
            karbo: "75g"
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const dayTabs = document.querySelectorAll('.tab-btn');
    const menuContainer = document.getElementById('menuContainer');
    
    // Get current day (1 = Monday, 5 = Friday). If weekend (0 or 6), default to Monday (1)
    let currentDay = new Date().getDay();
    if(currentDay === 0 || currentDay === 6) currentDay = 1; 

    // Initialize Menu
    renderMenu(currentDay);

    // Set Active Tab
    dayTabs.forEach(tab => {
        tab.classList.remove('active');
        if (parseInt(tab.getAttribute('data-day')) === currentDay) {
            tab.classList.add('active');
        }

        // Add Click Listener
        tab.addEventListener('click', (e) => {
            const selectedDay = parseInt(e.target.getAttribute('data-day'));
            
            // Remove active class from all
            dayTabs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            
            // Render new menu
            renderMenu(selectedDay);
        });
    });

    function renderMenu(dayIndex) {
        const data = menuData[dayIndex];
        if (!data) return;

        // Add slight fade effect
        menuContainer.style.opacity = 0;
        
        setTimeout(() => {
            menuContainer.innerHTML = `
                <div class="menu-header">
                    <div class="badge"><i class="fa-solid fa-calendar-day"></i> Menu Hari ${data.dayName}</div>
                    <h3>Paket Makanan Bergizi Seimbang</h3>
                </div>
                <div class="menu-content">
                    <div class="menu-visual">
                        ${data.visual}
                    </div>
                    <div class="menu-details">
                        <ul>
                            <li><i class="fa-solid fa-bowl-rice"></i> <strong>Utama:</strong> ${data.mainCourse}</li>
                            <li><i class="fa-solid fa-carrot"></i> <strong>Lauk & Sayur:</strong> ${data.sideDish}</li>
                            <li><i class="fa-solid fa-apple-whole"></i> <strong>Pelengkap:</strong> ${data.snack}</li>
                        </ul>
                        <div class="nutrition-box">
                            <div class="nutrition-item">
                                <span>${data.nutrition.kalori}</span>
                                <small>Energi</small>
                            </div>
                            <div class="nutrition-item">
                                <span>${data.nutrition.protein}</span>
                                <small>Protein</small>
                            </div>
                            <div class="nutrition-item">
                                <span>${data.nutrition.karbo}</span>
                                <small>Karbohidrat</small>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            menuContainer.style.transition = 'opacity 0.4s ease';
            menuContainer.style.opacity = 1;
        }, 150);
    }
});

// ==========================================
// Integrasi Scanner & Fitur Download Excel (Offline)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const scannerModal = document.getElementById('scannerModal');
    const openScannerBtn = document.getElementById('openScannerBtn');
    const closeScannerBtn = document.getElementById('closeScanner');
    const scanResultDiv = document.getElementById('scanResult');
    const resultNisn = document.getElementById('resultNisn');
    const downloadDataBtn = document.getElementById('downloadDataBtn');
    
    let html5QrcodeScanner = null;

    // Ambil data dari LocalStorage jika ada, jika tidak buat array kosong
    let scannedData = JSON.parse(localStorage.getItem('mbg_scanned_data')) || [];

    // Buka Modal Scanner
    openScannerBtn.addEventListener('click', () => {
        scannerModal.classList.add('show');
        scanResultDiv.style.display = 'none';
        
        // Inisialisasi Kamera Scanner
        html5QrcodeScanner = new Html5QrcodeScanner(
            "reader",
            { fps: 10, qrbox: {width: 250, height: 250} },
            /* verbose= */ false);
            
        html5QrcodeScanner.render(onScanSuccess, onScanFailure);
    });

    // Tutup Modal Scanner
    closeScannerBtn.addEventListener('click', closeScanner);
    window.addEventListener('click', (e) => {
        if (e.target === scannerModal) closeScanner();
    });

    function closeScanner() {
        scannerModal.classList.remove('show');
        if (html5QrcodeScanner) {
            html5QrcodeScanner.clear().catch(error => {
                console.error("Gagal menutup scanner. ", error);
            });
        }
    }

    // Fungsi ketika QR berhasil di-scan
    function onScanSuccess(decodedText, decodedResult) {
        // Matikan kamera setelah berhasil scan
        if (html5QrcodeScanner) {
            html5QrcodeScanner.clear();
        }
        
        // Tampilkan Pesan Sukses
        document.getElementById('reader').innerHTML = '';
        scanResultDiv.style.display = 'block';
        resultNisn.innerText = "ID / NISN: " + decodedText;

        // Simpan Data secara Lokal
        const timestamp = new Date().toLocaleString('id-ID');
        scannedData.push({
            waktu: timestamp,
            nisn: decodedText,
            status: "Berhasil Diambil"
        });
        
        // Simpan ke memory browser (LocalStorage) agar tidak hilang saat di-refresh
        localStorage.setItem('mbg_scanned_data', JSON.stringify(scannedData));
        
        console.log("Data berhasil disimpan sementara:", scannedData);
        
        // Tutup modal otomatis setelah 3 detik
        setTimeout(closeScanner, 3500);
    }

    function onScanFailure(error) {
        // Mengabaikan error ketika sedang mencari QR Code
    }

    // Fitur Download Data CSV (Excel)
    downloadDataBtn.addEventListener('click', () => {
        if (scannedData.length === 0) {
            alert("Belum ada data hasil scan yang tersimpan.");
            return;
        }

        // Membuat header tabel CSV
        let csvContent = "Waktu Scan,NISN / ID Siswa,Status\n";

        // Memasukkan setiap baris data
        scannedData.forEach(function(rowArray) {
            // Gabungkan setiap data dengan koma
            let row = `"${rowArray.waktu}","${rowArray.nisn}","${rowArray.status}"`;
            csvContent += row + "\n";
        });

        // Membuat Blob File untuk di-download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        
        // Membuat link download tersembunyi
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `Data_Scan_MBG_${new Date().toISOString().slice(0,10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        
        // Klik link otomatis
        link.click();
        
        // Bersihkan dokumen
        document.body.removeChild(link);
    });
});
