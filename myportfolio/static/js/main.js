// ============================================
// 1. تغییر تم (دارک/لایت)
// ============================================
const toggle = document.getElementById('themeToggle');
const icon = toggle.querySelector('i');

toggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
});

// ============================================
// 2. منو همبرگری
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// ============================================
// 3. هدر چسبنده با سایه
// ============================================
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// 4. تایپ‌رایتر
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const typingElement = document.querySelector('.typing');
    if (typingElement) {
        const texts = [
            'دانشجوی مهندسی کامپیوتر 🎓',
            'عاشق کد تمیز و طراحی 🚀',
            'همیشه در حال یادگیری 📚'
        ];
        let index = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const current = texts[index];
            if (isDeleting) {
                typingElement.textContent = current.substring(0, charIndex--);
                if (charIndex < 0) {
                    isDeleting = false;
                    index = (index + 1) % texts.length;
                }
            } else {
                typingElement.textContent = current.substring(0, charIndex++);
                if (charIndex === current.length) {
                    setTimeout(() => isDeleting = true, 1500);
                }
            }
            setTimeout(typeEffect, isDeleting ? 50 : 100);
        }
        typeEffect();
    }
});

// ============================================
// 5. انیمیشن اسکرول برای کارت‌ها
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.project-card, .note-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
// ============================================
// 6. فیلتر پروژه‌ها (در صفحه پروژه‌ها)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // حذف کلاس active از همه دکمه‌ها
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filter = this.dataset.filter;

                projectCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'flex';
                    } else {
                        const category = card.dataset.category || 'django';
                        if (category === filter) {
                            card.style.display = 'flex';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
});