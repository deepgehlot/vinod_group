document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // ------------------------------------------------------------------
  // 1. Header Scroll State
  // ------------------------------------------------------------------
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // ------------------------------------------------------------------
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');


  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle('translate-x-full', !open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileMenuBtn.addEventListener('click', () => toggleDrawer(true));
  mobileCloseBtn.addEventListener('click', () => toggleDrawer(false));
  mobileNavLinks.forEach(link => link.addEventListener('click', () => toggleDrawer(false)));

  // Mobile Drawer Accordion Toggles (+ / -)
  document.querySelectorAll('.mobile-acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const isOpen = !panel.classList.contains('hidden');
      panel.classList.toggle('hidden', isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      const iconSpan = btn.querySelector('.mobile-acc-icon');
      if (iconSpan) {
        iconSpan.textContent = isOpen ? '+' : '−';
      }
    });
  });

  // ------------------------------------------------------------------
  // 3. Hero Slider
  // ------------------------------------------------------------------
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  let currentSlide = 0;
  let slideInterval;

  const goToSlide = (index) => {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('text-white');
    dots[currentSlide].classList.add('text-white/50');
    dots[currentSlide].querySelector('.dot-bar').classList.remove('w-9', 'h-[2px]', 'bg-skyaccent');
    dots[currentSlide].querySelector('.dot-bar').classList.add('w-4', 'h-[1px]', 'bg-white/40');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('text-white');
    dots[currentSlide].classList.remove('text-white/50');
    dots[currentSlide].querySelector('.dot-bar').classList.add('w-9', 'h-[2px]', 'bg-skyaccent');
    dots[currentSlide].querySelector('.dot-bar').classList.remove('w-4', 'h-[1px]', 'bg-white/40');
  };

  const startSlider = () => {
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 6500);
  };

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(Number(dot.dataset.slide));
      startSlider();
    });
  });
  startSlider();

  // ------------------------------------------------------------------
  // 4. Our Businesses Editorial Carousel (OMNIYAT-inspired)
  // ------------------------------------------------------------------
  const bizTrack = document.getElementById('business-track');
  const bizPrev = document.getElementById('biz-prev');
  const bizNext = document.getElementById('biz-next');
  const bizProgress = document.getElementById('biz-progress');
  const bizCards = document.querySelectorAll('.biz-slide-card');
  let bizIndex = 0;

  const getVisibleCount = () => {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  const updateBusinessCarousel = () => {
    if (!bizTrack || bizCards.length === 0) return;
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, bizCards.length - visible);
    if (bizIndex > maxIndex) bizIndex = maxIndex;

    const cardWidth = bizCards[0].getBoundingClientRect().width;
    const gap = window.innerWidth >= 1024 ? 28 : 24;
    const offset = bizIndex * (cardWidth + gap);
    bizTrack.style.transform = `translateX(-${offset}px)`;

    const progressPct = maxIndex === 0 ? 100 : ((bizIndex + 1) / (maxIndex + 1)) * 100;
    if (bizProgress) {
      bizProgress.style.width = `${progressPct}%`;
    }
    if (bizPrev) bizPrev.disabled = bizIndex === 0;
    if (bizNext) bizNext.disabled = bizIndex >= maxIndex;
  };

  if (bizPrev && bizNext) {
    bizPrev.addEventListener('click', () => {
      if (bizIndex > 0) {
        bizIndex--;
        updateBusinessCarousel();
      }
    });
    bizNext.addEventListener('click', () => {
      const maxIndex = Math.max(0, bizCards.length - getVisibleCount());
      if (bizIndex < maxIndex) {
        bizIndex++;
        updateBusinessCarousel();
      } else {
        bizIndex = 0;
        updateBusinessCarousel();
      }
    });
    window.addEventListener('resize', updateBusinessCarousel);
    updateBusinessCarousel();
  }

  // ------------------------------------------------------------------
  // 5. FAQ Accordion (Single open at a time)
  // ------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-icon').innerHTML = '<i data-lucide="plus" class="w-4 h-4"></i>';
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        item.querySelector('.faq-icon').innerHTML = '<i data-lucide="minus" class="w-4 h-4"></i>';
      }

      if (window.lucide) lucide.createIcons();
    });
  });

  // ------------------------------------------------------------------
  // 6. Enquiry Form Validation & Prototype Feedback
  // ------------------------------------------------------------------
  const enquiryForm = document.getElementById('enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('full-name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const interest = document.getElementById('interest').value;
      const message = document.getElementById('message').value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !emailRegex.test(email) || phone.length < 7 || !interest || !message) {
        formFeedback.className = 'p-4 text-sm bg-red-50 text-red-800 border border-red-200';
        formFeedback.textContent = 'Please complete all required fields with a valid email address and phone number.';
        formFeedback.classList.remove('hidden');
        return;
      }

      formFeedback.className = 'p-4 text-sm bg-offwhite text-navy border border-gold/50';
      formFeedback.textContent = `Thank you, ${name}. Your enquiry regarding ${interest} has been validated in this homepage prototype. For immediate assistance, please call +91 95294 00400 or email info@vinodgroup.com.`;
      formFeedback.classList.remove('hidden');
      enquiryForm.reset();
    });
  }

  // ------------------------------------------------------------------
  // 7. Editorial Modal (Story, Chairman's Desk, Projects)
  // ------------------------------------------------------------------
  const modal = document.getElementById('info-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const closeModalBtn = document.getElementById('close-modal');

  const modalData = {
    story: {
      eyebrow: 'About Vinod Group · Est. 1997',
      title: 'Our Mission & Vision',
      body: `
        <p>Founded in 1997 and promoted by Mr. Vinod Singhvi and Mrs. Sunita Singhvi, Vinod Group initiated its journey from Jodhpur (Suncity), Rajasthan, and has grown into a diversified group across equity, commodities, real estate, hospitality, and social service.</p>
        <p><strong>Our Mission:</strong> To create a system that is client-centric, transparent, prudent, and foresighted; to assist clients in pursuing and achieving their aspirations; and to foster synergy driving growth for both market participants and society as a whole.</p>
        <p><strong>Our Vision:</strong> To deliver unparalleled services in an ever-evolving market, provide unwavering support to our business associates and clients, and create a unified platform for effortless financial interactions.</p>
      `
    },
    chairman: {
      eyebrow: 'Chairman & Managing Director',
      title: 'Mr. Vinod Singhvi',
      body: `
        <p>Established in 1997 by Mr. Vinod Singhvi, Vinod Group of Companies has grown from a small broking unit to a well-diversified financial services and real estate firm. Under Mr. Singhvi's leadership, the group prioritizes a customer-first attitude, ethical practices, and modern technology.</p>
        <p>Bringing over 19 years of expertise to the Indian Capital Market, Mr. Singhvi has propelled the group to new heights, built on strong moral values and industry trust. He also holds directorship in Vinod Infra Developers Limited, Vinod Commodities Limited, and Vinod Venture Private Limited.</p>
        <p>Expanding beyond financial services into hotels, commercial complexes, residential flats, and social service, these strategic initiatives reflect our commitment to holistic, responsible growth.</p>
      `
    },
    avenue: {
      eyebrow: 'Residential · Completed & Sold Out',
      title: 'Siddharth Avenue',
      body: `
        <p>Located conveniently near markets and schools in Jodhpur, Siddharth Avenue offers thoughtfully planned 2BHK and 3BHK residences designed for family comfort and accessibility.</p>
        <p><strong>Key Amenities:</strong> Swimming pool, gymnasium, fully air-conditioned event halls for parties, landscaped gardens, dedicated kids' playground, tranquil walking areas for senior citizens, and 24/7 reserved parking.</p>
        <p><em>Status:</em> All flats are currently completed and occupied. Connect with us to stay informed about upcoming residential opportunities.</p>
      `
    },
    residency: {
      eyebrow: 'Residential · Completed & Entirely Reserved',
      title: 'Siddharth Residency',
      body: `
        <p>Siddharth Residency offers 2BHK and 3BHK lifestyle apartments in Jodhpur crafted for convenience, security, and community living.</p>
        <p><strong>Key Amenities:</strong> Swimming pool, gymnasium, AC party hall, lush garden, kids' play area, walking track, senior citizen seating, reserved parking, 24x7 security, and automated Otis lifts.</p>
        <p><em>Status:</em> Completed and all flats are sold. Stay tuned for future residential projects by Vinod Infra Developers Ltd.</p>
      `
    },
    grand: {
      eyebrow: 'Hospitality · Coming Soon',
      title: 'The Grand Siddharth Hotel',
      body: `
        <p>An upcoming hospitality landmark designed to offer a distinguished blend of luxury and comfort in Jodhpur.</p>
        <p><strong>Planned Features:</strong> 90 well-appointed guest rooms, a stylish bar and restaurant, three spacious banquet halls spanning 2,500 sq. ft. each for events and gatherings, and a serene landscaped garden area.</p>
      `
    }
  };

  const openModal = (key) => {
    const data = modalData[key];
    if (!data) return;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  const storyBtn = document.getElementById('open-story-modal');
  const chairmanBtn = document.getElementById('open-chairman-modal');
  if (storyBtn) storyBtn.addEventListener('click', () => openModal('story'));
  if (chairmanBtn) chairmanBtn.addEventListener('click', () => openModal('chairman'));
  document.querySelectorAll('.open-project-modal').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });
  }

  // ------------------------------------------------------------------
  // 8. Back to Top
  // ------------------------------------------------------------------
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ------------------------------------------------------------------
  // 9. GSAP & ScrollTrigger Animations
  // ------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance choreography
    gsap.from('.hero-reveal', {
      y: 36,
      opacity: 0,
      duration: 1.15,
      stagger: 0.14,
      ease: 'power3.out',
      clearProps: 'transform'
    });

    // Sticky Interlude Pin + Vertical Scroll Glide (next section slides over it)
    gsap.utils.toArray('.sticky-interlude-wrap').forEach(section => {
      const img = section.querySelector('.sticky-parallax-img');
      const quote = section.querySelector('.interlude-quote');

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=90%',
        pin: true,
        pinSpacing: false
      });

      if (img) {
        gsap.fromTo(img,
          { yPercent: -12, scale: 1.12 },
          {
            yPercent: 12,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }

      if (quote) {
        gsap.fromTo(quote,
          { y: 40, opacity: 0.35 },
          {
            y: -20,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'bottom 30%',
              scrub: true
            }
          }
        );
      }
    });

    // Section headings reveal (trigger only when scrolled well into view)
    gsap.utils.toArray('.gsap-heading').forEach(el => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 75%',
          once: true
        }
      });
    });

    // About section reveal
    if (document.querySelector('.gsap-about-img')) {
      gsap.from('.gsap-about-img', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '#about', start: 'top 72%', once: true }
      });
    }
    if (document.querySelector('.gsap-about-text')) {
      gsap.from('.gsap-about-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '#about', start: 'top 72%', once: true }
      });
    }

    // Values / Why Choose stagger (works on both index.html and about-us.html)
    const valueCards = gsap.utils.toArray('.value-card');
    if (valueCards.length > 0) {
      gsap.from(valueCards, {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: valueCards[0].closest('section'), start: 'top 74%', once: true }
      });
    }

    // Featured Projects Intro Text Entrance (triggers when user arrives at #projects)
    gsap.from('.project-intro-anim', {
      y: 36,
      opacity: 0,
      duration: 0.95,
      stagger: 0.14,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 70%',
        once: true
      }
    });

    // Featured Projects Silky Horizontal Showcase + containerAnimation (Desktop >= 1024px)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const viewport = document.getElementById('projects-h-viewport');
      const track = document.getElementById('projects-h-track');
      const progressBar = document.getElementById('projects-progress-bar');
      const projectCounter = document.getElementById('project-counter');

      if (!viewport || !track) return;

      const getScrollAmount = () => -(track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: '#projects-stage',
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount()) * 1.15}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressBar) {
              progressBar.style.transform = `scaleX(${p})`;
            }
            if (projectCounter) {
              const activeIdx = p < 0.16 ? 0 : p < 0.5 ? 1 : p < 0.84 ? 2 : 3;
              projectCounter.textContent = activeIdx === 0 ? 'INTRO' : `0${activeIdx}`;
            }
          }
        }
      });

      // Animate each project's image and text smoothly as it glides in from the right
      gsap.utils.toArray('.project-h-panel').forEach((panel, idx) => {
        if (idx === 0) return; // Panel 0 uses .project-intro-anim vertical entrance
        const img = panel.querySelector('.h-panel-img');
        const texts = panel.querySelectorAll('.h-panel-text');

        if (img) {
          gsap.fromTo(img,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: 'left 85%',
                end: 'left 25%',
                scrub: 0.8
              }
            }
          );
        }

        if (texts.length > 0) {
          gsap.from(texts, {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: 'left 72%',
              once: true
            }
          });
        }
      });
    });

    // About Us Page: Pinned Scroll Transition (Our Mission -> Scroll -> Our Vision)
    const missionSection = document.getElementById('mission');
    const missionPanel = document.getElementById('mission-panel');
    const visionPanel = document.getElementById('vision-panel');
    const missionImg = document.getElementById('mission-img-layer');
    const visionImg = document.getElementById('vision-img-layer');

    if (missionSection && missionPanel && visionPanel) {
      mm.add('(min-width: 1024px)', () => {
        const missionTl = gsap.timeline({
          scrollTrigger: {
            trigger: missionSection,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 1
          }
        });

        // Hold Our Mission clearly first, then smoothly transition to Our Vision on deeper scroll
        missionTl
          .to(missionPanel, { opacity: 0, y: -32, duration: 0.7, ease: 'power2.in' }, 0.9)
          .fromTo(visionPanel, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }, 1.2)
          .to({}, { duration: 0.5 });

        if (missionImg && visionImg) {
          missionTl
            .to(missionImg, { opacity: 0, scale: 1.05, duration: 0.8, ease: 'power2.inOut' }, 0.95)
            .fromTo(visionImg, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' }, 1.05);
        }
      });
    }

    // Alternating Editorial Sections (Image Left / Content Right & vice versa)
    gsap.utils.toArray('.gsap-slide-left').forEach(el => {
      gsap.from(el, {
        x: -36,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 76%', once: true }
      });
    });

    gsap.utils.toArray('.gsap-slide-right').forEach(el => {
      gsap.from(el, {
        x: 36,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 76%', once: true }
      });
    });

    // Chairman reveal
    gsap.from('.gsap-chairman', {
      y: 38,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '.gsap-chairman', start: 'top 72%', once: true }
    });

    // Statistics counter animation
    document.querySelectorAll('.stat-counter').forEach(counter => {
      const target = Number(counter.dataset.target);
      const noComma = counter.dataset.noComma === 'true';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#glance', start: 'top 74%', once: true },
        onUpdate: () => {
          const rounded = Math.round(obj.val);
          counter.textContent = noComma ? String(rounded) : rounded.toLocaleString('en-IN');
        }
      });
    });

    // Footer reveal
    gsap.from('#site-footer > div', {
      y: 25,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '#site-footer', start: 'top 80%', once: true }
    });

    // Refresh ScrollTrigger positions once all images/fonts finish loading
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  }
});
