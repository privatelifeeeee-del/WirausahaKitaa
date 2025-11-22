/* ===================================
   Dark Mode Toggle - Light mode as default
=================================== */
function toggleDarkMode() {
    const body = document.body;
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    
    // Toggle dark mode class
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');
    
    // Update icons based on current mode
    if (body.classList.contains('dark-mode')) {
        // Switch to dark mode (moon visible, sun hidden)
        if (sunIcon) sunIcon.classList.add('hidden');
        if (moonIcon) moonIcon.classList.remove('hidden');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        // Switch to light mode (sun visible, moon hidden)
        if (sunIcon) sunIcon.classList.remove('hidden');
        if (moonIcon) moonIcon.classList.add('hidden');
        localStorage.setItem('darkMode', 'disabled');
    }
}

/* ===================================
   Initialize Dark Mode on Load (Light mode as default)
=================================== */
function initializeDarkMode() {
    const darkMode = localStorage.getItem('darkMode');
    const body = document.body;
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    
    // Default to light mode
    if (darkMode === 'enabled') {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        if (sunIcon) sunIcon.classList.add('hidden');
        if (moonIcon) moonIcon.classList.remove('hidden');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        if (sunIcon) sunIcon.classList.remove('hidden');
        if (moonIcon) moonIcon.classList.add('hidden');
    }
}

/* ===================================
   Scroll Animations
=================================== */
function initScrollAnimations() {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('section-main')) {
                    entry.target.classList.add('animated');
                } else if (entry.target.classList.contains('section-title')) {
                    entry.target.classList.add('animated');
                } else if (entry.target.classList.contains('gallery-item')) {
                    setTimeout(function() {
                        entry.target.classList.add('animated');
                    }, entry.target.dataset.delay || 0);
                } else if (entry.target.classList.contains('module-item')) {
                    setTimeout(function() {
                        entry.target.classList.add('animated');
                    }, entry.target.dataset.delay || 0);
                } else if (entry.target.classList.contains('contact-card')) {
                    setTimeout(function() {
                        entry.target.classList.add('animated');
                    }, entry.target.dataset.delay || 0);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.section-main, .section-title, .gallery-item, .module-item, .contact-card');
    animatedElements.forEach(function(item) {
        observer.observe(item);
    });
}

/* ===================================
   Notification Function
=================================== */
function showNotification(message, bgColor) {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.textContent = message;
        notification.className = 'notification ' + bgColor + ' show';
        
        setTimeout(function() {
            notification.classList.remove('show');
        }, 3000);
    }
}

/* ===================================
   Download File Function
=================================== */
// Data file paths
const filePaths = {
    'modul1': 'assets/documents/Panduan_Wirausaha_Permukiman.docx',
    'modul2': 'assets/documents/Panduan_Daya_Juang_Masyarakat_WebsiteReady.docx'
};

// Data modul information dengan CONTENT untuk pratinjau
const modulData = {
    'modul1': {
        title: 'Panduan Membangun Wirausaha untuk Masyarakat Permukiman',
        fileName: 'Panduan_Wirausaha_Permukiman.docx',
        content: [
            { 
                header: '1. Identifikasi Potensi Lokal di Permukiman', 
                body: 'Potensi lokal seperti keahlian warga, sumber daya, dan kebutuhan harian harus digali untuk menentukan jenis usaha yang tepat.' 
            },
            { 
                header: '2. Bentuk Kelompok Usaha Kecil (UMKM)', 
                body: 'Membangun usaha bersama membantu meringankan modal dan memperkuat manajemen usaha.' 
            },
            { 
                header: '3. Mulai dari Usaha Berbasis Kebutuhan Harian', 
                body: 'Jenis usaha seperti sembako, laundry, air isi ulang, dan katering sangat cocok di lingkungan permukiman.' 
            },
            { 
                header: '4. Kembangkan Produk Lokal atau Olahan Rumah Tangga', 
                body: 'Kerajinan, makanan olahan, dan hidroponik dapat menjadi peluang usaha kreatif.' 
            },
            { 
                header: '5. Manfaatkan Ruang Publik untuk Pelatihan', 
                body: 'Ruang RT/RW dapat digunakan untuk sosialisasi, pelatihan, dan koordinasi usaha.' 
            },
            { 
                header: '6. Pemasaran Murah dan Efektif', 
                body: 'Gunakan WhatsApp Group, Instagram, banner kecil, dan Google Maps untuk memperkenalkan usaha.' 
            },
            { 
                header: '7. Pengelolaan Keuangan Transparan', 
                body: 'Catat pemasukan dan pengeluaran secara rapi, terutama untuk usaha kelompok.' 
            },
            { 
                header: '8. Libatkan Anak Muda', 
                body: 'Anak muda dapat membantu dalam konten digital, desain, dan pemasaran online.' 
            },
            { 
                header: '9. Fokus pada Kualitas dan Kepercayaan', 
                body: 'Jaga kualitas produk dan layanan agar pelanggan loyal.' 
            },
            { 
                header: '10. Evaluasi Bulanan', 
                body: 'Lakukan evaluasi untuk mengetahui produk terlaris dan pengembangan usaha berikutnya.' 
            }
        ]
    },
    'modul2': {
        title: 'Panduan Membangun Daya Juang Masyarakat',
        fileName: 'Panduan_Daya_Juang_Masyarakat_WebsiteReady.docx',
        content: [
            { 
                header: '1. Bangun Kesadaran Bersama bahwa Perubahan Itu Mungkin', 
                body: 'Masyarakat sering tidak bergerak bukan karena tidak mampu, tetapi karena tidak merasa mampu. Mulai dari diskusi kecil, penyuluhan ringan, atau cerita sukses lokal dapat membuka mata warga bahwa perubahan itu bisa terjadi.' 
            },
            { 
                header: '2. Tingkatkan Gotong Royong sebagai Fondasi Mental', 
                body: 'Daya juang tumbuh ketika masyarakat saling mendukung. Kegiatan sosial seperti kerja bakti, aksi bantuan warga, dan program solidaritas dapat memperkuat ikatan sosial dan sikap pantang menyerah.' 
            },
            { 
                header: '3. Edukasi & Pelatihan: Kunci Kemandirian Mental dan Ekonomi', 
                body: 'Pelatihan keterampilan, workshop kewirausahaan, literasi keuangan, hingga pelatihan problem solving mampu meningkatkan kepercayaan diri dan kemampuan bertahan masyarakat.' 
            },
            { 
                header: '4. Libatkan Seluruh Kelompok Masyarakat', 
                body: 'Daya juang meningkat ketika semua elemen terlibat: anak muda sebagai penggerak digital, ibu rumah tangga sebagai motor produksi, dan lansia sebagai sumber kebijaksanaan.' 
            },
            { 
                header: '5. Tetapkan Target Bersama yang Jelas dan Terukur', 
                body: 'Tujuan membuat masyarakat terarah. Contoh: menciptakan 5 UMKM baru dalam 6 bulan atau mengadakan pelatihan bulanan. Target yang jelas meningkatkan fokus dan semangat kolektif.' 
            },
            { 
                header: '6. Sediakan Ruang untuk Inovasi & Kreativitas', 
                body: 'Forum ide, kotak saran, dan kompetisi inovasi membuat masyarakat merasa dihargai. Lingkungan yang kreatif cenderung lebih tangguh dan adaptif.' 
            },
            { 
                header: '7. Perkuat Kemandirian Ekonomi Lokal', 
                body: 'Dengan membangun UMKM, pasar kecil, dan penjualan online produk warga, masyarakat dapat mengurangi ketergantungan ekonomi luar. Ekonomi kuat = mental kuat.' 
            },
            { 
                header: '8. Bangun Lingkungan yang Positif dan Menginspirasi', 
                body: 'Slogan motivasi, cerita sukses warga, atau kegiatan yang menghidupkan optimisme mampu menyebarkan energi positif yang meningkatkan daya juang.' 
            },
            { 
                header: '9. Hadapi Masalah Secara Kolektif', 
                body: 'Tim respon cepat, layanan konseling relawan, atau musyawarah sehat membantu warga menghadapi masalah bersama. Tekanan yang dibagi menjadi lebih ringan, meningkatkan resiliensi.' 
            },
            { 
                header: '10. Rayakan Kemajuan Sekecil Apa Pun', 
                body: 'Apresiasi adalah bahan bakar semangat. Berikan penghargaan warga inspiratif, sertifikat pelatihan, atau pengumuman prestasi bulanan untuk menjaga momentum positif.' 
            }
        ]
    }
};

function downloadFile(modulKey) {
    const data = modulData[modulKey];
    const filePath = filePaths[modulKey];
    
    if (!data || !filePath) {
        console.error('Data modul atau path file tidak ditemukan');
        if (typeof showNotification === 'function') {
            showNotification('Error: Modul tidak ditemukan', 'bg-red-500');
        }
        return;
    }

    // Show loading notification
    if (typeof showNotification === 'function') {
        showNotification('Mengunduh dokumen...', 'bg-blue-500');
    }

    // Create download link
    const link = document.createElement('a');
    link.href = filePath;
    link.download = data.fileName;
    
    // Hide the link
    link.style.display = 'none';
    
    // Add to DOM and trigger click
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    setTimeout(() => {
        document.body.removeChild(link);
        
        // Show success notification
        if (typeof showNotification === 'function') {
            showNotification(data.fileName + ' berhasil diunduh!', 'bg-green-500');
        }
    }, 100);
}

/* ===================================
   Modal Functions
=================================== */
function showPreview(modulKey) {
    console.log('🔄 showPreview called for:', modulKey);
    
    // Akses data dari window.modulData yang sudah didefinisikan di download.js
    const data = window.modulData ? window.modulData[modulKey] : null;
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const previewModal = document.getElementById('preview-modal');

    // Debug logging
    console.log('Data:', data);
    console.log('Modal elements:', { modalTitle, modalBody, previewModal });

    if (!data) {
        console.error('❌ Data tidak ditemukan untuk modul:', modulKey);
        if (typeof showNotification === 'function') {
            showNotification('Data modul tidak ditemukan', 'bg-red-500');
        }
        return;
    }

    if (!modalTitle || !modalBody || !previewModal) {
        console.error('❌ Element modal tidak ditemukan');
        return;
    }

    // Set judul modal
    modalTitle.textContent = data.title;

    // Build konten
    let contentHTML = '';
    
    if (data.content && data.content.length > 0) {
        console.log('✅ Content found, length:', data.content.length);
        
        data.content.forEach((item, index) => {
            const stepNumber = index + 1;
            
            contentHTML += `
                <div class="step-card bg-white p-6 rounded-lg w-full mb-4 animate-scale" style="animation-delay: ${index * 0.1}s">
                    <span class="step-number text-4xl font-bold text-teal-600 block mb-2">${stepNumber}</span>
                    <h2 class="text-xl font-semibold text-gray-800 mb-3">${item.header}</h2>
                    <p class="text-gray-600 leading-relaxed">${item.body}</p>
                </div>
            `;
        });
    } else {
        console.warn('⚠️ No content found in data');
        contentHTML = '<p class="text-gray-600 text-center py-8">Konten tidak tersedia untuk pratinjau.</p>';
    }
    
    // Set konten ke modal
    modalBody.innerHTML = contentHTML;

    // Tampilkan modal
    previewModal.classList.remove('hidden');
    previewModal.classList.add('flex');
    
    setTimeout(() => {
        previewModal.classList.add('is-active');
        console.log('✅ Modal shown successfully');
    }, 50);
}

function closeModal() {
    const previewModal = document.getElementById('preview-modal');
    if (previewModal) {
        previewModal.classList.remove('is-active');
        
        setTimeout(() => {
            previewModal.classList.remove('flex');
            previewModal.classList.add('hidden');
        }, 400);
    }
}

/* ===================================
   Video Fallback Handler
=================================== */
function initVideoFallback() {
    const video = document.querySelector('.video-background video');
    
    if (video) {
        video.addEventListener('error', function() {
            // Jika video gagal dimuat, gunakan background gradient
            const videoBackground = document.querySelector('.video-background');
            if (videoBackground) {
                videoBackground.style.background = 'linear-gradient(135deg, #4938AC 0%, #0096FF 100%)';
                const fallbackImg = videoBackground.querySelector('img');
                if (fallbackImg) {
                    fallbackImg.style.display = 'block';
                }
            }
        });
        
        // Cek jika video bisa diputar
        video.addEventListener('canplay', function() {
            console.log('Video background berhasil dimuat');
        });
    }
}

/* ===================================
   Initialize on DOM Load
=================================== */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Dark Mode
    if (typeof initializeDarkMode === 'function') {
        initializeDarkMode();
    }

    // Hero Animation
    var heroElements = ['hero-title', 'hero-subtitle'];
    heroElements.forEach(function(id) {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('visible');
        }
    });

    // Init Scroll Animations
    if (typeof initScrollAnimations === 'function') {
        initScrollAnimations();
    }

    // Dark Mode Toggle Event
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle && typeof toggleDarkMode === 'function') {
        themeToggle.addEventListener('click', toggleDarkMode);
    }

    // Mobile Menu Toggle Event
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Close Mobile Menu on Link Click
    if (mobileMenu) {
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // Modal Events
    const previewModal = document.getElementById('preview-modal');
    const closeModalBtn = document.getElementById('close-modal');
    
    if (previewModal && typeof closeModal === 'function') {
        previewModal.addEventListener('click', function(e) {
            if (e.target.id === 'preview-modal') {
                closeModal();
            }
        });
    }
    
    if (closeModalBtn && typeof closeModal === 'function') {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Header Scroll Effect
    var lastScrollY = window.scrollY;
    const header = document.querySelector('header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            lastScrollY = window.scrollY;
        });
    }

    // Smooth Scroll Navigation
    var navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#' || targetId === '') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Initialize video fallback
    initVideoFallback();
});

// Make functions globally available
window.showNotification = showNotification;
window.downloadFile = downloadFile;
window.modulData = modulData;
window.showPreview = showPreview;
window.closeModal = closeModal;
window.toggleDarkMode = toggleDarkMode;
window.initializeDarkMode = initializeDarkMode;
window.initScrollAnimations = initScrollAnimations;