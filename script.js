// 1. Konfigurasi Tailwind CSS (Agar warna Primary jadi Pink)
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#db2777', // Warna Pink Rose Utama
                dark: '#1f2937',    // Warna Gelap untuk Teks
                secondary: '#fce7f3' // Warna Pink Sangat Muda
            },
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            }
        }
    }
}

// 2. Custom Style untuk Button (Agar tidak repot ketik ulang)
const style = document.createElement('style');
style.innerHTML = `
    .btn-primary {
        background-image: linear-gradient(to right, #db2777, #be185d);
        color: white;
        padding: 0.75rem 2rem;
        border-radius: 9999px;
        font-weight: 600;
        letter-spacing: 0.025em;
        transition: all 0.3s;
        display: inline-block;
        box-shadow: 0 4px 6px -1px rgba(219, 39, 119, 0.3);
    }
    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 15px -3px rgba(219, 39, 119, 0.4);
    }
`;
document.head.appendChild(style);


// 3. Alpine.js Data (Logic Interaktif)
document.addEventListener('alpine:init', () => {
    Alpine.data('beautyApp', () => ({
        // State Variables
        isScrolled: false,
        mobileMenuOpen: false,
        bookingModalOpen: false,
        lightboxOpen: false,
        lightboxSrc: '',
        activeTab: 'nail', // Default Tab: Nail Art

        // Functions
        init() {
            // Deteksi Scroll untuk Navbar
            window.addEventListener('scroll', () => {
                this.isScrolled = window.scrollY > 50;
            });
            
            // Jalankan Scroll Animation Observer
            this.setupObserver();
        },

        openModal() {
            this.bookingModalOpen = true;
            this.mobileMenuOpen = false;
        },

        openLightbox(src) {
            this.lightboxSrc = src;
            this.lightboxOpen = true;
        },

        setupObserver() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        }
    }));
});