/* ADEPT Care — small progressive enhancements */
(() => {
    'use strict';

    const header = document.getElementById('site-header');
    const toggle = document.querySelector('.nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    /* Sticky header shadow */
    if (header) {
        const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* Mobile navigation */
    if (toggle && mobileNav) {
        const setOpen = (open) => {
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            mobileNav.hidden = !open;
            mobileNav.classList.toggle('is-open', open);
        };

        toggle.addEventListener('click', () => {
            setOpen(toggle.getAttribute('aria-expanded') !== 'true');
        });

        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') setOpen(false);
        });
    }

    /* Homepage proof card: switch sample requests by trade */
    const proofTabs = Array.from(document.querySelectorAll('[data-proof-tab]'));
    if (proofTabs.length) {
        const panels = Array.from(document.querySelectorAll('[data-proof-panel]'));

        const selectTrade = (key, moveFocus) => {
            proofTabs.forEach((tab) => {
                const isActive = tab.dataset.proofTab === key;
                tab.classList.toggle('active', isActive);
                tab.setAttribute('aria-selected', String(isActive));
                tab.tabIndex = isActive ? 0 : -1;
                if (isActive && moveFocus) tab.focus();
            });

            panels.forEach((panel) => {
                panel.hidden = panel.dataset.proofPanel !== key;
            });
        };

        proofTabs.forEach((tab) => {
            tab.addEventListener('click', () => selectTrade(tab.dataset.proofTab, false));
        });

        proofTabs.forEach((tab, index) => {
            tab.addEventListener('keydown', (event) => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                event.preventDefault();
                const offset = event.key === 'ArrowRight' ? 1 : -1;
                const next = proofTabs[(index + offset + proofTabs.length) % proofTabs.length];
                selectTrade(next.dataset.proofTab, true);
            });
        });
    }

    /* Scroll reveals */
    const revealItems = document.querySelectorAll('[data-reveal]');
    if (revealItems.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        );
        revealItems.forEach((item) => observer.observe(item));
        // Failsafe: never leave content hidden if the observer does not fire.
        window.setTimeout(() => {
            revealItems.forEach((item) => item.classList.add('is-visible'));
        }, 1200);
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    /* Booking form: file name + photo preview */
    const fileInput = document.querySelector('[data-file-input]');
    if (fileInput) {
        const label = document.querySelector('[data-file-label]');
        const preview = document.querySelector('[data-file-preview]');
        fileInput.addEventListener('change', () => {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            if (label) label.textContent = file.name;
            if (preview && file.type.startsWith('image/')) {
                const url = URL.createObjectURL(file);
                preview.src = url;
                preview.hidden = false;
            }
        });
    }

    /* Booking form: prefill service from ?service= */
    const serviceSelect = document.querySelector('[data-service-select]');
    if (serviceSelect) {
        const params = new URLSearchParams(window.location.search);
        const requested = params.get('service');
        if (requested) {
            const match = Array.from(serviceSelect.options).find(
                (option) => option.value === requested
            );
            if (match) serviceSelect.value = requested;
        }
    }

    /* Disable submit once sent */
    const form = document.querySelector('[data-booking-form]');
    if (form) {
        form.addEventListener('submit', () => {
            const button = form.querySelector('[type="submit"]');
            if (button) {
                button.disabled = true;
                button.textContent = 'Sending…';
            }
        });
    }
})();
