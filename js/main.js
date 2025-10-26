document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    const slides = document.querySelector('.slides');
    const slideElements = document.querySelectorAll('.slide');
    const slideCount = slideElements.length;
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentSlide = 0;
    let slideInterval;
    let isTransitioning = false;
    
    function startSlider() {
        slideInterval = setInterval(() => {
            if (!isTransitioning) {
                nextSlide();
            }
        }, 5000);
    }
    
    function stopSlider() {
        clearInterval(slideInterval);
    }
    
    function setActiveSlide(index) {
        slideElements.forEach(slide => slide.classList.remove('active'));
        slideElements[index].classList.add('active');
    }
    
    function goToSlide(n) {
        if (isTransitioning || n === currentSlide) return;
        
        isTransitioning = true;
        
        setActiveSlide(n);
        
        slides.style.transform = `translateX(-${n * 20}%)`;
        
        dots.forEach(dot => dot.classList.remove('active'));
        dots[n].classList.add('active');
        
        currentSlide = n;
        
        setTimeout(() => {
            isTransitioning = false;
        }, 800);
    }
    
    function nextSlide() {
        let nextSlideIndex = (currentSlide + 1) % slideCount;
        goToSlide(nextSlideIndex);
    }
    
    function prevSlide() {
        let prevSlideIndex = (currentSlide - 1 + slideCount) % slideCount;
        goToSlide(prevSlideIndex);
    }
    
    nextBtn.addEventListener('click', () => {
        stopSlider();
        nextSlide();
        startSlider();
    });
    
    prevBtn.addEventListener('click', () => {
        stopSlider();
        prevSlide();
        startSlider();
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (isTransitioning || index === currentSlide) return;
            stopSlider();
            goToSlide(index);
            startSlider();
        });
    });
    
    const slider = document.querySelector('.slider');
    slider.addEventListener('mouseenter', stopSlider);
    slider.addEventListener('mouseleave', startSlider);
    
    setActiveSlide(0);
    startSlider();
    
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Xabaringiz yuborildi! Tez orada siz bilan bog\'lanamiz.');
            contactForm.reset();
        });
    }
});
