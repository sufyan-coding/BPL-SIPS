/**
 * A.B. Corporation & BPL Sips
 * Application Controller
 * Features: SPA Routing, Scroll Animations, 3D Tilt Hover, Interactive Map, Dynamic forms, Background particles
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. SPA ROUTING ENGINE ---
  const views = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

  function handleRoute() {
    let hash = window.location.hash || '#/';

    // Normalize hash
    if (hash === '') hash = '#/';

    // Close mobile drawer if open
    const drawer = document.getElementById('mobile-drawer');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const headerEl = document.getElementById('header');
    if (drawer && drawer.classList.contains('active')) {
      drawer.classList.remove('active');
      menuBtn.classList.remove('open');
      document.body.classList.remove('menu-open');
      if (headerEl) {
        headerEl.classList.remove('drawer-active');
      }
    }

    // Determine target view ID
    let targetViewId = 'view-home';
    let baseTitle = 'A.B. Corporation & BPL Sips';

    if (hash === '#/about') {
      targetViewId = 'view-about';
      document.title = `About Us | ${baseTitle} - Corporate Heritage`;
    } else if (hash === '#/our-tea') {
      targetViewId = 'view-our-tea';
      document.title = `Our Premium Tea - BPL Sips | ${baseTitle}`;
    } else if (hash === '#/imports') {
      targetViewId = 'view-imports';
      document.title = `Direct Sourcing & Imports | ${baseTitle}`;
    } else if (hash === '#/wholesale') {
      targetViewId = 'view-wholesale';
      document.title = `B2B Wholesale & Dealership | ${baseTitle}`;
    } else if (hash === '#/gallery') {
      targetViewId = 'view-gallery';
      document.title = `Visual Gallery | ${baseTitle}`;
    } else if (hash === '#/contact') {
      targetViewId = 'view-contact';
      document.title = `Contact Us | ${baseTitle}`;
    } else {
      document.title = `${baseTitle} | Premium Tea Importers & Wholesalers Pakistan`;
    }

    // Switch Views
    views.forEach(view => {
      if (view.id === targetViewId) {
        view.classList.add('active');
        // Let display: block take effect, then fade in
        setTimeout(() => {
          view.classList.add('visible');
        }, 50);
      } else {
        view.classList.remove('visible');
        view.classList.remove('active');
      }
    });

    // Update Navigation Links active state
    navLinks.forEach(link => {
      const linkHash = link.getAttribute('href');
      if (linkHash === hash || (hash === '#/' && linkHash === '#/')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Scroll to Top smoothly
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Re-trigger animations in the new view
    setTimeout(initScrollAnimations, 100);
  }

  window.addEventListener('hashchange', handleRoute);
  // Initial routing
  handleRoute();


  // --- 2. MOBILE HAMBURGER MENU DRAWER ---
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      drawer.classList.toggle('active');
      document.body.classList.toggle('menu-open');
      const headerEl = document.getElementById('header');
      if (headerEl) {
        headerEl.classList.toggle('drawer-active');
      }
    });
  }

  // Close drawer when any drawer link is clicked
  const drawerLinks = document.querySelectorAll('.drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      const headerEl = document.getElementById('header');
      if (drawer) drawer.classList.remove('active');
      if (menuBtn) menuBtn.classList.remove('open');
      document.body.classList.remove('menu-open');
      if (headerEl) headerEl.classList.remove('drawer-active');
    });
  });

  // Header Scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- 3. SCROLL REVEAL ANIMATIONS (IntersectionObserver) ---
  function initScrollAnimations() {
    const animElements = document.querySelectorAll('.reveal-fade-in, .reveal-slide-left, .reveal-slide-right');

    if ('IntersectionObserver' in window) {
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
      };

      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');

            // If it has numbers to animate, trigger them
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => {
              if (!counter.classList.contains('counted')) {
                animateCounter(counter);
              }
            });

            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      animElements.forEach(el => observer.observe(el));
    } else {
      // Fallback for older browsers
      animElements.forEach(el => el.classList.add('revealed'));
    }
  }

  // Animate counter logic
  function animateCounter(counterEl) {
    const target = parseInt(counterEl.getAttribute('data-count'), 10);
    const suffix = counterEl.innerText.replace(/[0-9]/g, '');
    let count = 0;
    const speed = target > 1000 ? 50 : 20; // faster update for larger counts
    const increment = Math.ceil(target / 40); // 40 steps total

    counterEl.classList.add('counted');

    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        clearInterval(timer);
        counterEl.innerText = target.toLocaleString() + suffix;
      } else {
        counterEl.innerText = count.toLocaleString() + suffix;
      }
    }, speed);
  }


  // --- 4. 3D JAR HOVER PERSPECTIVE TILT & FLIP ---
  const jarContainer = document.getElementById('hero-jar-container');
  const jarEl = jarContainer ? jarContainer.querySelector('.product-jar-3d') : null;
  const jarVideo = jarContainer ? jarContainer.querySelector('.jar-video') : null;

  if (jarContainer && jarEl) {
    let isFlipped = false;
    let isTransitioning = false;

    // Ensure video plays programmatically on load
    if (jarVideo) {
      jarVideo.play().catch(e => console.log("Autoplay prevented:", e));
    }

    // Toggle flip on click
    jarContainer.addEventListener('click', () => {
      if (isTransitioning) return;
      isFlipped = !isFlipped;
      isTransitioning = true;

      // Add temporary transition for the flip animation
      jarEl.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
      
      if (isFlipped) {
        jarEl.style.transform = 'rotateY(180deg)';
      } else {
        jarEl.style.transform = 'rotateY(0deg)';
      }

      // After transition completes, remove it to make mousemove responsive
      setTimeout(() => {
        jarEl.style.transition = '';
        isTransitioning = false;
      }, 800);
    });

    jarContainer.addEventListener('mousemove', (e) => {
      if (isTransitioning) return;

      const rect = jarContainer.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate within element
      const y = e.clientY - rect.top;  // y coordinate within element

      const width = rect.width;
      const height = rect.height;

      // Calculate rotation based on cursor proximity to center
      // Max tilt: 15 degrees
      const rotY = ((x / width) - 0.5) * 30;
      const rotX = ((y / height) - 0.5) * -30;

      // Apply transforms based on whether card is flipped
      if (isFlipped) {
        // Base is 180deg; invert rotY so tilt behaves naturally on the back face
        jarEl.style.transform = `rotateX(${rotX}deg) rotateY(${180 - rotY}deg) scale(1.03)`;
      } else {
        jarEl.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
      }
    });

    jarContainer.addEventListener('mouseleave', () => {
      if (isTransitioning) return;
      
      // Add smooth reset transition
      jarEl.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
      
      if (isFlipped) {
        jarEl.style.transform = 'rotateY(180deg) scale(1)';
      } else {
        jarEl.style.transform = 'rotateY(0deg) scale(1)';
      }

      // Clear transition after reset animation ends
      setTimeout(() => {
        if (!isTransitioning) {
          jarEl.style.transition = '';
        }
      }, 500);
    });
  }


  // --- 5. INTERACTIVE SOURCE SHIPPING MAP & DASHBOARD ---
  const mapNodes = document.querySelectorAll('.map-node');
  const mapSlides = document.querySelectorAll('.map-slide');
  const mapSpecs = document.querySelectorAll('.map-specs-content');
  const mapTrails = document.querySelectorAll('.shipping-trail');
  const mapContainer = document.querySelector('.map-container');

  function activateSourcingNode(slideId) {
    if (!slideId) return;

    // 1. Highlight the map nodes
    mapNodes.forEach(node => {
      if (node.getAttribute('data-slide') === slideId) {
        node.classList.add('active');
      } else {
        node.classList.remove('active');
      }
    });

    // 2. Switch the specs card content and animate progress bars
    mapSpecs.forEach(spec => {
      if (spec.id === `specs-${slideId}`) {
        spec.classList.add('active');
        // Animate its progress bars
        const fills = spec.querySelectorAll('.bar-fill');
        fills.forEach(fill => {
          fill.style.width = fill.getAttribute('data-width') || '0%';
        });
      } else {
        spec.classList.remove('active');
        // Reset progress bars of inactive ones
        const fills = spec.querySelectorAll('.bar-fill');
        fills.forEach(fill => {
          fill.style.width = '0%';
        });
      }
    });

    // 3. Switch the picture-in-picture slide photo
    mapSlides.forEach(slide => {
      if (slide.id === `slide-${slideId}`) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // 4. Update the theme accent color wrapper on map container for glowing borders
    if (mapContainer) {
      mapContainer.className = 'map-container shadow-lg';
      mapContainer.classList.add(`theme-${slideId}`);
    }

    // 5. Activate shipping route path glow highlights
    mapTrails.forEach(trail => {
      if (trail.id === `trail-${slideId}`) {
        trail.classList.add('active');
      } else if (slideId === 'pakistan') {
        // For Karachi Port, light up both import corridors coming into it!
        trail.classList.add('active');
      } else {
        trail.classList.remove('active');
      }
    });
  }

  // Bind interaction event listeners
  mapNodes.forEach(node => {
    const slideId = node.getAttribute('data-slide');
    node.addEventListener('mouseenter', () => activateSourcingNode(slideId));
    node.addEventListener('click', () => activateSourcingNode(slideId));
  });

  // Automatically initialize first node active (Kenya)
  const initialActiveNode = document.querySelector('.map-node.active') || document.querySelector('[data-slide="kenya"]');
  if (initialActiveNode) {
    const initialSlideId = initialActiveNode.getAttribute('data-slide');
    setTimeout(() => {
      activateSourcingNode(initialSlideId);
    }, 300);
  }


  // --- 6. FAQ ACCORDION TRIGGER ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      // Close other accordion items
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });


  // --- 7. GALLERY CATEGORY FILTER & LIGHTBOX ---
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxCap = document.getElementById('lightbox-caption');

  // Filter items
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox click trigger
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.querySelector('.gallery-img').getAttribute('src');
      const imgAlt = item.querySelector('.gallery-img').getAttribute('alt');
      const titleText = item.querySelector('h4').innerText;

      if (lightbox && lightboxImg) {
        lightboxImg.src = imgSrc;
        lightboxImg.alt = imgAlt;
        lightboxCap.innerText = titleText;
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Stop page scrolling
      }
    });
  });

  // Close Lightbox
  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = 'auto'; // Re-enable page scrolling
    });

    // Close on click outside image
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  }


  // --- 8. DDYNAMIC FORM SUBMISSIONS ---
  const wholesaleQuoteForm = document.getElementById('wholesale-quote-form');
  const wholesalePartnerForm = document.getElementById('wholesale-partner-form');
  const generalContactForm = document.getElementById('general-contact-form');

  function handleFormSubmit(form, successMsgId) {
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Perform simple validation
      let isValid = true;
      const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--accent)';
        } else {
          input.style.borderColor = 'rgba(11, 122, 40, 0.15)';
        }
      });

      if (isValid) {
        // Show success msg
        const successMsg = document.getElementById(successMsgId);
        if (successMsg) {
          successMsg.classList.remove('hidden');
          form.reset();

          // Hide message after 8 seconds
          setTimeout(() => {
            successMsg.classList.add('hidden');
          }, 8000);
        }
      }
    });
  }

  handleFormSubmit(wholesaleQuoteForm, 'b2b-form-success');
  handleFormSubmit(wholesalePartnerForm, 'w-form-success');
  handleFormSubmit(generalContactForm, 'c-form-success');


  // --- 9. DECORATIVE FLOATING LEAF PARTICLES ---
  const leafContainer = document.getElementById('leaf-particles');
  const maxLeaves = 15;

  if (leafContainer) {
    // Generate falling leaf divs
    for (let i = 0; i < maxLeaves; i++) {
      createLeafParticle();
    }
  }

  function createLeafParticle() {
    const leaf = document.createElement('div');
    leaf.classList.add('leaf-particle');

    // Randomize properties
    const startX = Math.random() * 100; // viewport percentage
    const startDelay = Math.random() * 12; // seconds
    const startScale = 0.5 + Math.random() * 0.8; // scale size
    const duration = 12 + Math.random() * 10; // seconds

    leaf.style.left = `${startX}%`;
    leaf.style.animationDelay = `${startDelay}s`;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.transform = `scale(${startScale})`;

    leafContainer.appendChild(leaf);
  }

  // --- 10. PARALLAX BACKGROUND EFFECT ---
  const parallaxSection = document.querySelector('.garden-to-cup-section');
  const parallaxBg = parallaxSection ? parallaxSection.querySelector('.parallax-bg') : null;

  if (parallaxSection && parallaxBg) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = parallaxSection.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          if (rect.top < windowHeight && rect.bottom > 0) {
            const speed = 0.35; // parallax speed multiplier
            const yOffset = (rect.top * speed);
            parallaxBg.style.transform = `translateY(${yOffset}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // --- 11. PREMIUM TESTIMONIALS CAROUSEL ---
  const testimonialTrack = document.getElementById('testimonial-track');
  const testimonialSlides = Array.from(testimonialTrack ? testimonialTrack.children : []);
  const testimonialNext = document.getElementById('testimonial-next');
  const testimonialPrev = document.getElementById('testimonial-prev');
  const testimonialIndicators = document.getElementById('testimonial-indicators');

  if (testimonialTrack && testimonialSlides.length > 0) {
    let currentTestimonialIndex = 0;
    let autoPlayInterval = null;
    const scrollIntervalTime = 6000; // 6 seconds

    // Generate dot indicators dynamically
    testimonialSlides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
      testimonialIndicators.appendChild(dot);

      dot.addEventListener('click', () => {
        jumpToTestimonial(idx);
        restartAutoPlay();
      });
    });

    const testimonialDots = Array.from(testimonialIndicators.querySelectorAll('.carousel-dot'));

    function renderTestimonialSlide() {
      testimonialTrack.style.transform = `translateX(-${currentTestimonialIndex * 100}%)`;
      testimonialDots.forEach((dot, idx) => {
        if (idx === currentTestimonialIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function jumpToTestimonial(index) {
      if (index < 0) {
        currentTestimonialIndex = testimonialSlides.length - 1;
      } else if (index >= testimonialSlides.length) {
        currentTestimonialIndex = 0;
      } else {
        currentTestimonialIndex = index;
      }
      renderTestimonialSlide();
    }

    if (testimonialNext) {
      testimonialNext.addEventListener('click', () => {
        jumpToTestimonial(currentTestimonialIndex + 1);
        restartAutoPlay();
      });
    }

    if (testimonialPrev) {
      testimonialPrev.addEventListener('click', () => {
        jumpToTestimonial(currentTestimonialIndex - 1);
        restartAutoPlay();
      });
    }

    function startAutoPlay() {
      autoPlayInterval = setInterval(() => {
        jumpToTestimonial(currentTestimonialIndex + 1);
      }, scrollIntervalTime);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
      }
    }

    function restartAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    // Pause on hover
    const carouselContainer = document.querySelector('.testimonial-carousel-container');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', stopAutoPlay);
      carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }

    startAutoPlay();
  }

});
