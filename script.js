document.addEventListener('DOMContentLoaded', () => {
    /* -------------------------------------------------------------------------- */
    /* Sticky Header                                                              */
    /* -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* -------------------------------------------------------------------------- */
    /* Mobile Navigation                                                          */
    /* -------------------------------------------------------------------------- */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMobileMenu() {
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeMobileMenu() {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    }

    mobileMenuBtn.addEventListener('click', openMobileMenu);
    closeMenuBtn.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close on overlay click
    mobileNav.addEventListener('click', (e) => {
        if (e.target === mobileNav) {
            closeMobileMenu();
        }
    });

    /* -------------------------------------------------------------------------- */
    /* FAQ Accordion                                                              */
    /* -------------------------------------------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-body').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                const body = item.querySelector('.faq-body');
                body.style.maxHeight = body.scrollHeight + 30 + "px"; // 30px for padding
            }
        });
    });
    
    /* Initialize Marquee Clone for seamless loop if needed */
    const brandsTrack = document.querySelector('.brands-track');
    if(brandsTrack) {
        // Clone the content for a smoother seamless marquee
        const clone = brandsTrack.innerHTML;
        brandsTrack.innerHTML += clone;
        // The CSS animation will handle movement
    }
});
