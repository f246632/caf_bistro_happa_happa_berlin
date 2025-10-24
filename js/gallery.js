/* ========================================
   Gallery & Modal JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // Gallery Modal Functionality
    // ========================================
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.getElementById('modalClose');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    const galleryItems = document.querySelectorAll('.gallery-item');

    let currentImageIndex = 0;
    let images = [];

    // Initialize gallery
    function initGallery() {
        galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            const imageSrc = item.getAttribute('data-image') || img.src;
            const imageAlt = img.alt;

            images.push({
                src: imageSrc,
                alt: imageAlt
            });

            // Add click event to open modal
            item.addEventListener('click', function() {
                openModal(index);
            });

            // Add keyboard accessibility
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `View image: ${imageAlt}`);

            item.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(index);
                }
            });
        });
    }

    // Open modal
    function openModal(index) {
        currentImageIndex = index;
        updateModalImage();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling

        // Focus management for accessibility
        modalClose.focus();
    }

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling

        // Return focus to the gallery item that opened the modal
        if (galleryItems[currentImageIndex]) {
            galleryItems[currentImageIndex].focus();
        }
    }

    // Update modal image
    function updateModalImage() {
        if (images[currentImageIndex]) {
            modalImage.src = images[currentImageIndex].src;
            modalImage.alt = images[currentImageIndex].alt;

            // Add loading animation
            modalImage.style.opacity = '0';
            modalImage.onload = function() {
                modalImage.style.transition = 'opacity 0.3s ease';
                modalImage.style.opacity = '1';
            };
        }
    }

    // Navigate to previous image
    function showPreviousImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateModalImage();
    }

    // Navigate to next image
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateModalImage();
    }

    // Event Listeners
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalPrev) {
        modalPrev.addEventListener('click', showPreviousImage);
    }

    if (modalNext) {
        modalNext.addEventListener('click', showNextImage);
    }

    // Close modal when clicking outside the image
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!modal.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeModal();
                break;
            case 'ArrowLeft':
                showPreviousImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (modal) {
        modal.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        modal.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - show next
                showNextImage();
            } else {
                // Swiped right - show previous
                showPreviousImage();
            }
        }
    }

    // ========================================
    // Gallery Animation on Scroll
    // ========================================
    const galleryObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const galleryObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);

                galleryObserver.unobserve(entry.target);
            }
        });
    }, galleryObserverOptions);

    // Apply initial styles and observe
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        galleryObserver.observe(item);
    });

    // ========================================
    // Lightbox Alternative (Fallback)
    // ========================================
    // If modal doesn't exist, create a simple lightbox
    if (!modal && galleryItems.length > 0) {
        console.warn('Gallery modal not found. Using fallback lightbox.');

        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const lightbox = document.createElement('div');
                lightbox.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    cursor: pointer;
                `;

                const lightboxImg = document.createElement('img');
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightboxImg.style.cssText = `
                    max-width: 90%;
                    max-height: 90vh;
                    object-fit: contain;
                    border-radius: 10px;
                `;

                lightbox.appendChild(lightboxImg);
                document.body.appendChild(lightbox);

                lightbox.addEventListener('click', function() {
                    this.remove();
                });
            });
        });
    }

    // ========================================
    // Preload Adjacent Images
    // ========================================
    function preloadAdjacentImages(index) {
        const prevIndex = (index - 1 + images.length) % images.length;
        const nextIndex = (index + 1) % images.length;

        [prevIndex, nextIndex].forEach(i => {
            if (images[i] && !images[i].preloaded) {
                const img = new Image();
                img.src = images[i].src;
                images[i].preloaded = true;
            }
        });
    }

    // Preload on modal open
    const originalOpenModal = openModal;
    openModal = function(index) {
        originalOpenModal(index);
        preloadAdjacentImages(index);
    };

    // ========================================
    // Initialize Gallery
    // ========================================
    if (galleryItems.length > 0) {
        initGallery();
        console.log(`Gallery initialized with ${images.length} images`);
    }

    // ========================================
    // Accessibility: Announce image changes
    // ========================================
    const createAriaLiveRegion = function() {
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.style.cssText = `
            position: absolute;
            left: -10000px;
            width: 1px;
            height: 1px;
            overflow: hidden;
        `;
        document.body.appendChild(liveRegion);
        return liveRegion;
    };

    const ariaLiveRegion = createAriaLiveRegion();

    const originalUpdateModalImage = updateModalImage;
    updateModalImage = function() {
        originalUpdateModalImage();
        if (ariaLiveRegion && images[currentImageIndex]) {
            ariaLiveRegion.textContent = `Showing image ${currentImageIndex + 1} of ${images.length}: ${images[currentImageIndex].alt}`;
        }
    };

});
