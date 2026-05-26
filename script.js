(function () {
    'use strict';

    // ─── Navbar scroll ───
    var navbar = document.getElementById('navbar');
    var mobileBar = document.getElementById('mobileBookingBar');
    var lastScroll = 0;

    function handleScroll() {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        if (y > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        if (y > 600) {
            mobileBar.classList.add('visible');
        } else {
            mobileBar.classList.remove('visible');
        }
        lastScroll = y;
    }

    var scrollTicking = false;
    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(function () {
                handleScroll();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });

    // ─── Mobile menu ───
    var navToggle = document.getElementById('navToggle');
    var mobileMenu = document.getElementById('mobileMenu');
    var menuLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

    function toggleMenu() {
        var isOpen = mobileMenu.classList.toggle('open');
        navToggle.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', toggleMenu);
        for (var i = 0; i < menuLinks.length; i++) {
            menuLinks[i].addEventListener('click', function () {
                if (mobileMenu.classList.contains('open')) {
                    toggleMenu();
                }
            });
        }
    }

    // ─── Scroll reveal ───
    var revealEls = document.querySelectorAll('.reveal');
    var revealObserver = null;

    if ('IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    entries[i].target.classList.add('visible');
                    revealObserver.unobserve(entries[i].target);
                }
            }
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        for (var j = 0; j < revealEls.length; j++) {
            revealObserver.observe(revealEls[j]);
        }
    } else {
        // Fallback: show everything
        for (var k = 0; k < revealEls.length; k++) {
            revealEls[k].classList.add('visible');
        }
    }

    // ─── FAQ accordion ───
    var faqQuestions = document.querySelectorAll('.faq-question');
    for (var f = 0; f < faqQuestions.length; f++) {
        faqQuestions[f].addEventListener('click', function () {
            var item = this.parentElement;
            var answer = item.querySelector('.faq-answer');
            var inner = answer ? answer.querySelector('.faq-answer-inner') : null;
            var isOpen = item.classList.contains('open');

            // Close all
            var allItems = document.querySelectorAll('.faq-item');
            for (var a = 0; a < allItems.length; a++) {
                allItems[a].classList.remove('open');
                var ans = allItems[a].querySelector('.faq-answer');
                if (ans) ans.style.maxHeight = '0';
                var btn = allItems[a].querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            }

            // Toggle current
            if (!isOpen && answer && inner) {
                item.classList.add('open');
                answer.style.maxHeight = inner.scrollHeight + 'px';
                this.setAttribute('aria-expanded', 'true');
            }
        });
    }

    // ─── Lightbox ───
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
    var galleryItems = document.querySelectorAll('[data-lightbox]');

    function openLightbox(src, alt) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt || '';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(function () {
            if (lightboxImg) lightboxImg.src = '';
        }, 500);
    }

    for (var g = 0; g < galleryItems.length; g++) {
        galleryItems[g].addEventListener('click', function () {
            var img = this.querySelector('img');
            if (img) openLightbox(img.src, img.alt);
        });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeLightbox();
            if (mobileMenu && mobileMenu.classList.contains('open')) {
                toggleMenu();
            }
        }
    });

    // ─── Smooth scroll for anchor links ───
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var s = 0; s < anchors.length; s++) {
        anchors[s].addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href && href.length > 1) {
                var target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    var offset = navbar.offsetHeight + 20;
                    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            }
        });
    }

    // Initial check
    handleScroll();
})();
