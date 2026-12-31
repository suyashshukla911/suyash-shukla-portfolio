        /* ========================================================
           THEME + MEDIA STORAGE
           ======================================================== */
        const MEDIA_DB = 'suyashPortfolioMedia';
        const MEDIA_VERSION = 1;
        let mediaCache = {};
        function getMedia(key) { return mediaCache[key] || ''; }
        function openMediaDB() {
            return new Promise((resolve, reject) => {
                const req = indexedDB.open(MEDIA_DB, MEDIA_VERSION);
                req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains('images')) req.result.createObjectStore('images'); };
                req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
            });
        }
        async function loadMedia() {
            try {
                const db = await openMediaDB(), tx = db.transaction('images', 'readonly'), store = tx.objectStore('images');
                const keysReq = store.getAllKeys();
                keysReq.onsuccess = () => {
                    const keys = keysReq.result, pairs = [];
                    keys.forEach(key => { const r = store.get(key); r.onsuccess = () => { mediaCache[key] = r.result; if (--pending === 0) finish(); }; });
                    let pending = keys.length;
                    const finish = () => { refreshMediaUI(); if (typeof renderProjects === 'function') renderProjects(document.querySelector('.filter-chip.active')?.dataset.filter || 'all'); };
                    if (!pending) finish();
                };
            } catch (e) { console.warn('Media storage unavailable', e); }
        }
        async function saveMedia(key, data) {
            mediaCache[key] = data;
            try { const db = await openMediaDB(); db.transaction('images', 'readwrite').objectStore('images').put(data, key); } catch (e) { console.warn('Could not save image', e); }
            refreshMediaUI(); if (typeof renderProjects === 'function') renderProjects(document.querySelector('.filter-chip.active')?.dataset.filter || 'all');
        }
        async function clearMedia() {
            mediaCache = {};
            try { const db = await openMediaDB(); db.transaction('images', 'readwrite').objectStore('images').clear(); } catch (e) { }
            refreshMediaUI(); if (typeof renderProjects === 'function') renderProjects('featured');
        }
        function refreshMediaUI() {
            const hero = getMedia('hero'), heroImg = document.getElementById('heroPhoto');
            if (heroImg) {
                const source = heroImg.parentElement.querySelector('source');
                source.media = hero ? 'not all' : '(max-width: 700px)';
                heroImg.src = hero || 'media/images/profile.webp';
            }
            ['hero', 'about'].forEach(key => { const box = document.getElementById('preview-' + key); if (!box) return; const img = getMedia(key); box.innerHTML = img ? `<img src="${img}" alt="${key} portfolio image">` : '<span class="media-placeholder">No image yet</span>'; });
            const select = document.getElementById('mediaProjectSelect'), preview = document.getElementById('preview-project');
            if (select && preview) { const img = getMedia('project:' + select.value); preview.innerHTML = img ? `<img src="${img}" alt="Project image preview">` : '<span class="media-placeholder">No image yet</span>'; }
        }
        function fillProjectMediaSelect() { const select = document.getElementById('mediaProjectSelect'); if (!select) return; select.innerHTML = PROJECTS.map(p => `<option value="${p.slug}">${p.title}</option>`).join(''); refreshMediaUI(); }
        (function themeManager() { const root = document.documentElement, saved = localStorage.getItem('suyash-theme'); root.dataset.theme = saved === 'light' ? 'light' : 'dark'; function update() { const dark = root.dataset.theme === 'dark';['themeToggle', 'themeToggleMobile'].forEach(id => { const b = document.getElementById(id); if (b) { b.textContent = dark ? '☀' : '☾'; b.title = dark ? 'Switch to light theme' : 'Switch to dark theme'; b.setAttribute('aria-pressed', String(dark)); } }); } function toggle() { const dark = root.dataset.theme === 'dark'; root.dataset.theme = dark ? 'light' : 'dark'; localStorage.setItem('suyash-theme', dark ? 'light' : 'dark'); update(); } document.getElementById('themeToggle')?.addEventListener('click', toggle); document.getElementById('themeToggleMobile')?.addEventListener('click', toggle); update(); })();
        loadMedia();

        /* ========================================================
           PROFILE PHOTO PARALLAX + CLASSY CURSOR
           ======================================================== */
        (function polishPointer() {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const fine = window.matchMedia('(pointer:fine)').matches;
            const portrait = document.getElementById('heroPortrait');
            const cursor = document.getElementById('customCursor');
            const dot = document.getElementById('customCursorDot');
            if (!fine) return;
            let mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my, px = 0, py = 0;
            if (reduced) return;
            if (!matchMedia('(pointer: fine)').matches) return;
            document.body.classList.add('cursor-ready');
            window.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (portrait && !reduced) { const r = portrait.getBoundingClientRect(); if (r.width) { const rx = ((e.clientX - r.left) / r.width - .5) * 2; const ry = ((e.clientY - r.top) / r.height - .5) * 2; const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; if (inside) { px = rx * 4; py = ry * 4; } else { px *= .94; py *= .94; } } } });
            function tick() {
                if (document.hidden) return;
                if (!window.aeroStrikeGameOpen) {
                    cx += (mx - cx) * .18; cy += (my - cy) * .18;
                    cursor.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
                    dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
                    if (portrait && !reduced) portrait.style.transform = `perspective(900px) rotateX(${-py}deg) rotateY(${px}deg) translateZ(0)`;
                }
                requestAnimationFrame(tick);
            }
            document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
            tick();
            document.querySelectorAll('a,button,input,select').forEach(el => {
                el.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
                el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
            });
        })();


        /* ========================================================
           CONTEXTUAL MOUSE CONTROLLER

           IMPORTANT:
           - The portfolio keeps the existing custom cursor everywhere
             on the normal page.
           - Whenever any internal modal/detail/lightbox is open, the
             custom cursor is disabled and the browser-native cursor is
             restored, exactly like the ChessMind view.
           - A MutationObserver keeps this correct for dynamically
             created/updated modal content and nested lightboxes.
           ======================================================== */
        (() => {
            const modalSelectors = [
                '#aerostrikeModal',
                '#chessmindModal',
                '#associationDetailOverlay',
                '#credentialLightbox',
                '#experienceLightbox',
                '#projectPhotoLightbox',
                '#modalOverlay'
            ];

            const modalIsOpen = () => modalSelectors.some(selector => {
                const el = document.querySelector(selector);
                return !!el && el.classList.contains('open');
            });

            const syncModalCursor = () => {
                const active = modalIsOpen();
                document.body.classList.toggle('native-modal-cursor', active);
            };

            const cursorObserver = new MutationObserver(syncModalCursor);
            for (const selector of modalSelectors) {
                cursorObserver.observe(document.querySelector(selector), {
                    attributes: true, attributeFilter: ['class']
                });
            }

            syncModalCursor();
        })();

        /* ========================================================
           NAV
           ======================================================== */
        const header = document.getElementById('siteHeader');
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 40);
        });
        const mobileMenu = document.getElementById('mobileMenu');
        document.getElementById('menuOpenBtn').addEventListener('click', () => mobileMenu.classList.add('open'));
        document.getElementById('menuCloseBtn').addEventListener('click', () => mobileMenu.classList.remove('open'));
        document.querySelectorAll('[data-nav-m]').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

        // active section highlight
        const navLinks = document.querySelectorAll('[data-nav]');
        const sections = ['work', 'experience', 'associations', 'skills', 'labs', 'credentials', 'contact'].map(id => document.getElementById(id));
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    const match = document.querySelector('[data-nav][href="#' + entry.target.id + '"]');
                    if (match) match.classList.add('active');
                }
            });
        }, { rootMargin: '-40% 0px -50% 0px' });
        sections.forEach(s => s && navObserver.observe(s));

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        /* ========================================================
           RENDER: DOMAIN COUNTS
           ======================================================== */
        Object.keys(DOMAIN_LABELS).forEach(d => {
            const el = document.querySelector('[data-count="' + d + '"]');
            if (el) el.textContent = PROJECTS.filter(p => p.domain === d).length + ' project' + (PROJECTS.filter(p => p.domain === d).length === 1 ? '' : 's');
        });

        /* ========================================================
           RENDER: PROJECT GRID + FILTERS
           ======================================================== */
        const projectGrid = document.getElementById('projectGrid');

        /* ========================================================
           PROJECT PHOTO LIGHTBOX
           ======================================================== */
        const projectPhotoLightbox = document.getElementById('projectPhotoLightbox');
        const projectPhotoClose = document.getElementById('projectPhotoClose');
        const projectPhotoPrev = document.getElementById('projectPhotoPrev');
        const projectPhotoNext = document.getElementById('projectPhotoNext');
        const projectPhotoImage = document.getElementById('projectPhotoImage');
        const projectPhotoKicker = document.getElementById('projectPhotoKicker');
        const projectPhotoTitle = document.getElementById('projectPhotoTitle');
        const projectPhotoCaption = document.getElementById('projectPhotoCaption');
        const projectPhotoCounter = document.getElementById('projectPhotoCounter');
        const projectPhotoThumbs = document.getElementById('projectPhotoThumbs');

        let currentProjectImages = [];
        let currentProjectImage = 0;
        let currentProject = null;

        function showProjectPhoto(index) {
            if (!currentProjectImages.length) return;
            currentProjectImage = (index + currentProjectImages.length) % currentProjectImages.length;
            const current = currentProjectImages[currentProjectImage];
            projectPhotoImage.classList.remove('loaded');
            projectPhotoImage.src = current.src;
            projectPhotoImage.alt = current.alt;
            projectPhotoImage.onload = () => projectPhotoImage.classList.add('loaded');
            projectPhotoCounter.textContent = `${currentProjectImage + 1} / ${currentProjectImages.length}`;
            projectPhotoPrev.disabled = currentProjectImages.length < 2;
            projectPhotoNext.disabled = currentProjectImages.length < 2;
            projectPhotoThumbs.querySelectorAll('.project-photo-thumb').forEach((thumb, i) => thumb.classList.toggle('active', i === currentProjectImage));
        }

        function openProjectPhotoLightbox(images, index, p) {
            if (!images || !images.length) return;
            currentProjectImages = images;
            currentProject = p;
            projectPhotoKicker.textContent = `${p.category} · ${DOMAIN_LABELS[p.domain] || 'Project'}`;
            projectPhotoTitle.textContent = p.title;
            projectPhotoCaption.textContent = p.overview || p.desc || 'Project evidence';
            projectPhotoThumbs.innerHTML = images.map((image, i) => `
                <button class="project-photo-thumb" type="button" aria-label="Open project photo ${i + 1}">
                    <img src="${image.src}" alt="${image.alt} thumbnail" loading="lazy">
                </button>
            `).join('');
            projectPhotoThumbs.querySelectorAll('.project-photo-thumb').forEach((thumb, i) => thumb.addEventListener('click', () => showProjectPhoto(i)));
            showProjectPhoto(index);
            projectPhotoLightbox.classList.add('open');
            projectPhotoLightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
            document.body.style.overflow = 'hidden';
        }

        function closeProjectPhotoLightbox() {
            projectPhotoLightbox.classList.remove('open');
            projectPhotoLightbox.setAttribute('aria-hidden', 'true');
            projectPhotoImage.classList.remove('loaded');
            document.body.classList.remove('lightbox-open');
            if (document.getElementById('modalOverlay')?.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }

        projectPhotoClose.addEventListener('click', closeProjectPhotoLightbox);
        projectPhotoPrev.addEventListener('click', () => showProjectPhoto(currentProjectImage - 1));
        projectPhotoNext.addEventListener('click', () => showProjectPhoto(currentProjectImage + 1));
        projectPhotoLightbox.addEventListener('click', event => { if (event.target === projectPhotoLightbox) closeProjectPhotoLightbox(); });
        document.addEventListener('keydown', event => {
            if (!projectPhotoLightbox.classList.contains('open')) return;
            if (event.key === 'Escape') closeProjectPhotoLightbox();
            if (event.key === 'ArrowLeft') showProjectPhoto(currentProjectImage - 1);
            if (event.key === 'ArrowRight') showProjectPhoto(currentProjectImage + 1);
        });

        function galleryMarkup(p, prefix = 'project') {
            return `
                <div class="${prefix}-gallery">
                    <div class="${prefix}-gallery-main" data-gallery-main>
                        <div class="project-gallery-placeholder" data-gallery-placeholder>
                            Add images to ./assets/projects/${p.slug}/ (01.png, 02.png, 03.png …)
                        </div>
                        <div class="${prefix}-gallery-controls">
                            <button class="${prefix}-gallery-btn" type="button" data-gallery-prev aria-label="Previous photo">←</button>
                            <span class="${prefix}-gallery-count" data-gallery-count>0 / 0</span>
                            <button class="${prefix}-gallery-btn" type="button" data-gallery-next aria-label="Next photo">→</button>
                        </div>
                    </div>
                    <div class="${prefix}-gallery-thumbs" data-gallery-thumbs></div>
                </div>
            `;
        }

        function setupGallery(root, p, prefix = 'project') {
            if (!root) return;

            const main = root.querySelector('[data-gallery-main]');
            const thumbs = root.querySelector('[data-gallery-thumbs]');
            const count = root.querySelector('[data-gallery-count]');
            const prev = root.querySelector('[data-gallery-prev]');
            const next = root.querySelector('[data-gallery-next]');
            const placeholder = root.querySelector('[data-gallery-placeholder]');

            const loaded = [];
            let index = 0;

            const update = () => {
                if (!loaded.length) {
                    count.textContent = '0 / 0';
                    prev.disabled = true;
                    next.disabled = true;
                    return;
                }

                index = (index + loaded.length) % loaded.length;
                main.querySelectorAll('img[data-gallery-image]').forEach(img => img.remove());
                placeholder.style.display = 'none';

                const img = document.createElement('img');
                img.dataset.galleryImage = '1';
                img.tabIndex = 0;
                img.setAttribute('role','button');
                img.setAttribute('aria-label', `Enlarge ${p.title} image ${index+1}`);
                img.addEventListener('keydown', event => {
                    if (['Enter',' '].includes(event.key)) {
                        event.preventDefault();
                        img.click();
                    }
                });
                img.loading = 'lazy';
                setImageSize(img, loaded[index]); img.src = loaded[index];
                img.alt = `${p.title} — image ${index + 1}`;
                main.insertBefore(img, main.firstChild);

                count.textContent = `${index + 1} / ${loaded.length}`;
                prev.disabled = loaded.length < 2;
                next.disabled = loaded.length < 2;

                thumbs.querySelectorAll('.project-gallery-thumb, .modal-project-gallery-thumb')
                    .forEach((button, i) => button.classList.toggle('active', i === index));
            };

            const addImage = src => {
                loaded.push(src);

                const thumb = document.createElement('button');
                thumb.type = 'button';
                thumb.className = `${prefix}-gallery-thumb`;
                thumb.innerHTML = `<img src="${src.replace('.webp', '.thumb.webp')}" alt="${p.title} thumbnail ${loaded.length}" loading="lazy">`;

                thumb.querySelector('img').addEventListener('error', () => {
                    const pos = loaded.indexOf(src);
                    if (pos >= 0) loaded.splice(pos, 1);
                    thumb.remove();
                    if (index >= loaded.length) index = Math.max(0, loaded.length - 1);
                    update();
                });

                thumb.addEventListener('click', e => {
                    e.stopPropagation();
                    index = loaded.indexOf(src);
                    update();
                });

                thumbs.appendChild(thumb);
            };

            prev.addEventListener('click', e => {
                e.stopPropagation();
                if (!loaded.length) return;
                index = index - 1;
                update();
            });

            next.addEventListener('click', e => {
                e.stopPropagation();
                if (!loaded.length) return;
                index = index + 1;
                update();
            });

            main.addEventListener('click', e => {
                const image = e.target.closest('img[data-gallery-image]');
                if (!image || !loaded.length) return;
                e.stopPropagation();
                openProjectPhotoLightbox(loaded.map((src, i) => ({ src, alt: `${p.title} — image ${i + 1}` })), index, p);
            });

            p.images.forEach(addImage);

            update();
        }

        function renderProjects(filter) {
            projectGrid.innerHTML = '';
            document.querySelectorAll('.filter-chip').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.filter === filter));
            const list = filter === 'featured' ? featuredSlugs.map(slug => PROJECTS.find(p => p.slug === slug)) : filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.domain === filter);

            list.forEach(p => {
                const card = document.createElement('article');
                card.className = 'project-card';

                const projectImage = getMedia('project:' + p.slug);

                card.innerHTML = `
                    <div class="project-info">
                        <div class="pc-top">
                            <span class="pc-cat">${p.category}</span>
                            <span class="pc-status">${p.status}</span>
                        </div>

                        <h3>${p.title}</h3>
                        <p class="pc-desc">${p.desc}</p>

                        <div class="pc-tags">
                            ${p.tags.slice(0, 5).map(t => `<span class="tag">${t}</span>`).join('')}
                        </div>

                        <button class="pc-more" type="button">Open case study →</button>
                    </div>

                    ${galleryMarkup(p, 'project')}
                `;

                card.querySelector('.pc-more').addEventListener('click', e => {
                    e.stopPropagation();
                    openModal(p);
                });

                card.addEventListener('click', e => {
                    if (e.target.closest('.project-gallery') || e.target.closest('.pc-more')) return;
                    openModal(p);
                });

                projectGrid.appendChild(card);
                setupGallery(card.querySelector('.project-gallery'), p, 'project');

                if (projectImage && !card.querySelector('.project-gallery img')) {
                    // Legacy browser-stored project image remains usable as a fallback.
                    const fallback = new Image();
                    fallback.src = projectImage;
                    fallback.alt = p.title;
                    fallback.style.cursor = 'zoom-in';
                    fallback.addEventListener('click', e => {
                        e.stopPropagation();
                        openProjectPhotoLightbox([{ src: projectImage, alt: p.title }], 0, p);
                    });
                    fallback.addEventListener('load', () => {
                        const main = card.querySelector('[data-gallery-main]');
                        const placeholder = main.querySelector('[data-gallery-placeholder]');
                        if (placeholder) placeholder.style.display = 'none';
                        main.insertBefore(fallback, main.firstChild);
                    });
                }
            });
        }

        renderProjects('featured');

        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                renderProjects(chip.dataset.filter);
                document.querySelectorAll('.domain-card').forEach(c => c.classList.remove('active'));
            });
        });

        document.querySelectorAll('.domain-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.domain-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');

                const domain = card.dataset.domain;
                document.querySelectorAll('.filter-chip').forEach(c =>
                    c.classList.toggle('active', c.dataset.filter === domain)
                );

                renderProjects(domain);
                document.getElementById('work').scrollIntoView({ behavior: 'smooth' });

                if (domain === 'cyber') {
                    openCybersecurityDemo();
                }
            });
        });


        /* ========================================================
           MODAL
           ======================================================== */
        const modalOverlay = document.getElementById('modalOverlay');
        const modalContent = document.getElementById('modalContent');
        function openModal(p) {
            if (projectPhotoLightbox.classList.contains('open')) closeProjectPhotoLightbox();
            modalContent.innerHTML = `
                <button class="modal-close" id="modalCloseBtn" aria-label="Close">✕</button>

                <span class="pc-cat">${p.category} · ${DOMAIN_LABELS[p.domain]}</span>
                <h3>${p.title}</h3>
                <p class="m-outcome">${p.overview}</p>

                <div id="modalProjectGallery">${galleryMarkup(p, 'modal-project')}</div>

                <div class="modal-section"><h5>Why</h5><p>${p.why}</p></div>
                <div class="modal-section"><h5>Architecture</h5><p>${p.architecture}</p></div>
                <div class="modal-section"><h5>Technology</h5><p>${p.tech}</p></div>
                <div class="modal-section"><h5>Challenges</h5><p>${p.challenges}</p></div>
                <div class="modal-section"><h5>Results</h5><p>${p.results}</p></div>
                <div class="modal-section"><h5>Learnings</h5><p>${p.learnings}</p></div>

                <div class="modal-actions">
                    ${p.github ? `<a class="btn btn-ghost btn-sm" href="${p.github}" target="_blank" rel="noopener">View project ↗</a>` : '<p>Internship report withheld for privacy.</p>'}
                </div>
            `;

            modalOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';

            document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
            setupGallery(document.getElementById('modalProjectGallery').querySelector('.modal-project-gallery'), p, 'modal-project');
        }

        function closeModal() {
            modalOverlay.classList.remove('open');
            if (!projectPhotoLightbox.classList.contains('open')) document.body.style.overflow = '';
        }
        modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

        /* ========================================================
           RENDER: TIMELINE
           ======================================================== */
        const timelineList = document.getElementById('timelineList');

        const experienceLightbox = document.getElementById('experienceLightbox');
        const experienceLightboxClose = document.getElementById('experienceLightboxClose');
        const experienceLightboxPrev = document.getElementById('experienceLightboxPrev');
        const experienceLightboxNext = document.getElementById('experienceLightboxNext');
        const experienceLightboxImage = document.getElementById('experienceLightboxImage');
        const experienceLightboxTitle = document.getElementById('experienceLightboxTitle');
        const experienceLightboxRole = document.getElementById('experienceLightboxRole');
        const experienceLightboxCompany = document.getElementById('experienceLightboxCompany');
        const experienceLightboxDetail = document.getElementById('experienceLightboxDetail');
        const experienceLightboxBullets = document.getElementById('experienceLightboxBullets');
        const experienceLightboxEvidence = document.getElementById('experienceLightboxEvidence');
        const experienceLightboxCounter = document.getElementById('experienceLightboxCounter');
        const experienceLightboxThumbs = document.getElementById('experienceLightboxThumbs');
        let currentExperienceImages = [];
        let currentExperienceImage = 0;

        let currentExperienceEntry = null;

        function showExperienceLightboxImage(index) {
            if (!currentExperienceImages.length) return;
            currentExperienceImage = (index + currentExperienceImages.length) % currentExperienceImages.length;
            const current = currentExperienceImages[currentExperienceImage];
            experienceLightboxImage.classList.remove('loaded');
            experienceLightboxImage.src = current.src;
            experienceLightboxImage.alt = current.alt;
            experienceLightboxImage.onload = () => experienceLightboxImage.classList.add('loaded');
            experienceLightboxCounter.textContent = `${currentExperienceImage + 1} / ${currentExperienceImages.length}`;
            experienceLightboxPrev.disabled = currentExperienceImages.length < 2;
            experienceLightboxNext.disabled = currentExperienceImages.length < 2;
            experienceLightboxThumbs.querySelectorAll('.experience-lightbox-thumb').forEach((thumb, i) => thumb.classList.toggle('active', i === currentExperienceImage));
        }

        function openExperienceLightbox(images, index, entry) {
            if (!images || !images.length) return;
            currentExperienceImages = images;
            currentExperienceEntry = entry;

            experienceLightboxTitle.textContent = `${entry.company} — ${entry.role}`;
            experienceLightboxRole.textContent = entry.role;
            experienceLightboxCompany.textContent = `${entry.company} · ${entry.date} · ${entry.loc}`;
            experienceLightboxDetail.textContent = entry.detail || '';
            experienceLightboxBullets.innerHTML = entry.sections?.length
                ? entry.sections.map(section => `<li><strong>${section.title}:</strong> ${Array.isArray(section.body) ? section.body.join(' ') : section.body}</li>`).join('')
                : (entry.bullets?.length ? entry.bullets.map(b => `<li>${b}</li>`).join('') : '');
            experienceLightboxEvidence.innerHTML = entry.evidence?.length
                ? `<div class="experience-lightbox-evidence-label">Evidence &amp; documentation</div><div class="experience-lightbox-evidence-links">${entry.evidence.map(item => `<a class="btn btn-ghost btn-sm" href="${item.file}" target="_blank" rel="noopener">${item.label} ↗</a>`).join('')}</div>`
                : '';

            experienceLightboxThumbs.innerHTML = images.map((image, i) => `<button class="experience-lightbox-thumb" type="button" aria-label="Open image ${i + 1}"><img src="${image.src}" alt="${image.alt} thumbnail" loading="lazy"></button>`).join('');
            experienceLightboxThumbs.querySelectorAll('.experience-lightbox-thumb').forEach((thumb, i) => thumb.addEventListener('click', () => showExperienceLightboxImage(i)));
            showExperienceLightboxImage(index);
            experienceLightbox.classList.add('open');
            experienceLightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
            document.body.style.overflow = 'hidden';
        }

        function closeExperienceLightbox() {
            experienceLightbox.classList.remove('open');
            experienceLightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');
            document.body.style.overflow = '';
        }

        experienceLightboxClose.addEventListener('click', closeExperienceLightbox);
        experienceLightboxPrev.addEventListener('click', () => showExperienceLightboxImage(currentExperienceImage - 1));
        experienceLightboxNext.addEventListener('click', () => showExperienceLightboxImage(currentExperienceImage + 1));
        experienceLightbox.addEventListener('click', event => { if (event.target === experienceLightbox) closeExperienceLightbox(); });
        document.addEventListener('keydown', event => {
            if (!experienceLightbox.classList.contains('open')) return;
            if (event.key === 'Escape') closeExperienceLightbox();
            if (event.key === 'ArrowLeft') showExperienceLightboxImage(currentExperienceImage - 1);
            if (event.key === 'ArrowRight') showExperienceLightboxImage(currentExperienceImage + 1);
        });

        EXPERIENCE.forEach((e, i) => {
            e.evidence = certificatesByRole[e.slug] || [];
            const item = document.createElement('div');
            item.className = 'tl-item' + (e.current ? ' current' : '');
            item.dataset.experienceSlug = e.slug;
            item.innerHTML = `
    <div class="tl-dot"></div>
    <div class="tl-date">${e.date} · ${e.loc}</div>

    <div class="tl-content-grid">
        <div class="tl-details">
            <div class="tl-head" data-toggle>
                <div class="experience-open-target" role="button" tabindex="0"
                     aria-label="Expand ${e.company} experience">
                    <h3>${e.role}</h3>
                    <div class="role-loc">${e.company}</div>
                    <div class="experience-open-hint">View role and photos ↗</div>
                </div>
                <div class="tl-toggle" aria-hidden="true">+</div>
            </div>

            <div class="tl-body">
                <div class="tl-body-inner">
                    <p>${e.detail || ''}</p>
                    <ul>${(e.bullets || []).slice(0,3).map(point => `<li>${point}</li>`).join('')}</ul>

                </div>
            </div>
        </div>

        ${e.images?.length ? `
        <div class="experience-gallery" data-experience-gallery>
            <div class="experience-gallery-frame" data-experience-gallery-frame>
                <div class="experience-gallery-placeholder" data-experience-gallery-placeholder>
                    Loading photos?
                </div>
            </div>
            <div class="experience-gallery-controls">
                <button class="experience-gallery-btn" type="button"
                        data-gallery-prev aria-label="Previous photo">←</button>
                <span class="experience-gallery-counter" data-gallery-counter>0 / 0</span>
                <button class="experience-gallery-btn" type="button"
                        data-gallery-next aria-label="Next photo">→</button>
            </div>
        </div>` : ''}
    </div>
`;

            const tlHead = item.querySelector('.tl-head');
            const openTarget = item.querySelector('.experience-open-target');
            const toggle = item.querySelector('.tl-toggle');

            openTarget?.setAttribute('aria-expanded','false');
            const panel = item.querySelector('.tl-body');
            panel.inert = true;
            const toggleExperience = () => {
                const isOpen = item.classList.toggle('open');
                panel.inert = !isOpen;
                openTarget?.setAttribute('aria-expanded',String(isOpen));
                toggle.textContent = isOpen ? '−' : '+';
            };

            tlHead?.addEventListener('click', event => {
                if (event.target.closest('a, button')) return;
                toggleExperience();
            });

            openTarget?.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleExperience();
                }
            });

            if (e.images?.length) {
                const frame = item.querySelector('[data-experience-gallery-frame]');
                const placeholder = item.querySelector('[data-experience-gallery-placeholder]');
                const counter = item.querySelector('[data-gallery-counter]');
                const prev = item.querySelector('[data-gallery-prev]');
                const next = item.querySelector('[data-gallery-next]');
                const loaded = [];
                let current = 0;

                function renderGallery() {
                    item.__experienceLoadedImages = loaded;
                    item.__experienceCurrent = current;

                    if (!loaded.length) {
                        counter.textContent = '0 / 0';
                        prev.disabled = true;
                        next.disabled = true;
                        placeholder.innerHTML = `
                            No evidence photos found yet.<br>
                            Add <strong>01.png, 02.png, 03.png …</strong> to
                            <strong>assets/experience/${e.slug}/images/</strong>
                        `;
                        placeholder.style.display = '';
                        frame.querySelectorAll('img[data-experience-gallery-image]').forEach(img => img.remove());
                        return;
                    }

                    current = (current + loaded.length) % loaded.length;
                    item.__experienceCurrent = current;

                    placeholder.style.display = 'none';
                    frame.querySelectorAll('img[data-experience-gallery-image]').forEach(img => img.remove());

                    const img = document.createElement('img');
                    img.dataset.experienceGalleryImage = '1';
                    img.loading = 'lazy';
                    setImageSize(img, loaded[current].src);
                    img.src = loaded[current].src;
                    img.tabIndex = 0;
                    img.setAttribute('role','button');
                    img.addEventListener('keydown', event => {
                        if (['Enter',' '].includes(event.key)) {
                            event.preventDefault();
                            img.click();
                        }
                    });
                    img.alt = loaded[current].alt;
                    img.setAttribute('aria-label', 'Enlarge ' + img.alt);

                    img.addEventListener('click', event => {
                        event.stopPropagation();
                        openExperienceLightbox(loaded, current, e);
                    });

                    frame.insertBefore(img, frame.firstChild);

                    counter.textContent = `${current + 1} / ${loaded.length}`;
                    prev.disabled = loaded.length < 2;
                    next.disabled = loaded.length < 2;
                }

                e.images.forEach((src, i) => loaded.push({src, alt: `${e.company} — ${e.role}, image ${i+1}`}));
                renderGallery();
                prev.addEventListener('click', event => {
                    event.stopPropagation();
                    if (!loaded.length) return;
                    current--;
                    renderGallery();
                });

                next.addEventListener('click', event => {
                    event.stopPropagation();
                    if (!loaded.length) return;
                    current++;
                    renderGallery();
                });

            }

            for (const certificate of e.evidence) {
                const link = document.createElement('a');
                link.href = certificate.file;
                link.textContent = certificate.label + ' ↗';
                link.className = 'btn btn-ghost btn-sm';
                link.target = '_blank';
                link.rel = 'noopener';
                item.querySelector('.tl-body-inner').append(link);
            }
            timelineList.appendChild(item);
        });

        /* ========================================================
           RENDER: SKILLS
           ======================================================== */
        const skillsGrid = document.getElementById('skillsGrid');
        SKILLS.forEach(s => {
            const div = document.createElement('div');
            div.className = 'skill-cluster' + (s.cls ? ' ' + s.cls : '');
            div.innerHTML = `<h3><span class="sw"></span>${s.name}</h3>
                <div class="skill-groups">${(s.groups || []).map(group => `
                    <div class="skill-group">
                        <div class="skill-group-title">${group.title}</div>
                        <div class="skill-tags">${group.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
                    </div>`).join('')}</div>`;
            skillsGrid.appendChild(div);
        });

        /* ========================================================
           RENDER: CERTIFICATIONS + PROFILES + ACHIEVEMENTS
           ======================================================== */
        const certGrid = document.getElementById('certGrid');
        const proudGrid = document.getElementById('proudGrid');
        const profileGrid = document.getElementById('profileGrid');

        function safeUrl(url) {
            return typeof url === 'string' && /^(https?:\/\/|mailto:)/i.test(url) ? url : '';
        }

        function createCredentialMedia(images, title, onClick) {
            const wrap = document.createElement('div');
            wrap.className = 'cert-media';
            wrap.setAttribute('role', 'button');
            wrap.setAttribute('tabindex', '0');
            wrap.setAttribute('aria-label', `Open ${title} certificate images`);

            const first = images?.[0] || '';
            if (first) {
                const img = document.createElement('img');
                img.loading = 'lazy'; setImageSize(img, first); img.src = first;
                img.alt = `${title} certificate`;
                img.loading = 'lazy';
                img.onerror = () => {
                    img.remove();
                    const fallback = document.createElement('div');
                    fallback.className = 'cert-media-fallback';
                    fallback.textContent = 'Add certificate image';
                    wrap.appendChild(fallback);
                };
                wrap.appendChild(img);
            } else {
                const fallback = document.createElement('div');
                fallback.className = 'cert-media-fallback';
                fallback.textContent = 'Add certificate image';
                wrap.appendChild(fallback);
            }

            if ((images?.length || 0) > 1) {
                const count = document.createElement('span');
                count.className = 'cert-photo-count';
                count.textContent = `${images.length} photos`;
                wrap.appendChild(count);
            }

            wrap.addEventListener('click', onClick);
            wrap.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onClick();
                }
            });

            return wrap;
        }

        function createLinkButton(label, url, className = 'cert-action') {
            const valid = safeUrl(url);
            if (!valid) {
                const span = document.createElement('span');
                span.className = className + ' disabled';
                span.textContent = `${label} · add URL`;
                return span;
            }

            const a = document.createElement('a');
            a.className = className;
            a.href = valid;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = `${label} ↗`;
            return a;
        }

        CERTS.forEach((c, index) => {
            const div = document.createElement('article');
            div.className = 'cert-card';

            const media = createCredentialMedia(c.images, c.title, () => openCredentialModal(c, index));
            div.appendChild(media);

            const body = document.createElement('div');
            body.className = 'cert-card-body credential-clickable';
            body.setAttribute('role', 'button');
            body.setAttribute('tabindex', '0');
            body.setAttribute('aria-label', `Open ${c.title} details`);
            body.addEventListener('click', event => {
                if (event.target.closest('a, button')) return;
                openCredentialModal(c, index);
            });
            body.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openCredentialModal(c, index);
                }
            });
            body.innerHTML = `
                <span class="badge">${c.issuer}</span>
                <h5>${c.title}</h5>
                <p class="cert-learning"><strong>What I gained:</strong> ${c.learning}</p>
            `;

            const actions = document.createElement('div');
            actions.className = 'cert-actions';
            if (c.pdf) {
                const pdf = document.createElement('a');
                pdf.href = c.pdf;
                pdf.className = 'cert-action';
                pdf.textContent = 'View certificate (PDF)';
                pdf.target = '_blank';
                pdf.rel = 'noopener';
                actions.appendChild(pdf);
            } else {
                actions.appendChild(createLinkButton('Verify credential', c.verification));
            }
            if ((c.images?.length || 0) > 1) {
                const galleryButton = document.createElement('button');
                galleryButton.type = 'button';
                galleryButton.className = 'cert-action';
                galleryButton.textContent = `View ${c.images.length} photos`;
                galleryButton.addEventListener('click', () => openCredentialModal(c, index));
                actions.appendChild(galleryButton);
            } else {
                const viewButton = document.createElement('button');
                viewButton.type = 'button';
                viewButton.className = 'cert-action';
                viewButton.textContent = 'View certificate';
                viewButton.addEventListener('click', () => openCredentialModal(c, index));
                actions.appendChild(viewButton);
            }

            body.appendChild(actions);
            div.appendChild(body);
            certGrid.appendChild(div);
        });

        PROUD_OF.forEach(item => {
            const article = document.createElement('article');
            article.className = 'proud-card';
            article.innerHTML = `
                <div class="proud-media" role="button" tabindex="0" aria-label="Open ${item.title}">
                    <img src="${(item.images || [])[0] || ''}" alt="${item.title}" loading="lazy">
                    ${(item.images?.length || 0) > 1 ? `<span class="proud-photo-count">${item.images.length} photos</span>` : ''}
                </div>
                <div class="proud-body credential-clickable" role="button" tabindex="0" aria-label="Open ${item.title} details">
                    <span class="badge">${item.issuer}</span>
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                    <div class="tag-row">
                        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            `;
            const media = article.querySelector('.proud-media');
            const body = article.querySelector('.proud-body');
            const open = () => openAchievementModal(item);
            body.addEventListener('click', event => {
                if (event.target.closest('a, button')) return;
                open();
            });
            body.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open();
                }
            });
            media.addEventListener('click', open);
            media.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open();
                }
            });
            media.querySelector('img').addEventListener('error', event => {
                event.target.style.display = 'none';
                media.textContent = 'Add achievement photo';
                media.style.display = 'grid';
                media.style.placeItems = 'center';
                media.style.color = 'var(--text-muted)';
                media.style.font = '500 .72rem var(--font-mono)';
            });
            proudGrid.appendChild(article);
        });

        PROFILES.forEach(p => {
            const valid = safeUrl(p.url);
            const card = document.createElement(valid ? 'a' : 'div');
            card.className = 'profile-card';
            if (valid) {
                card.href = p.url;
                card.target = '_blank';
                card.rel = 'noopener noreferrer';
                card.setAttribute('aria-label', `Open ${p.name} profile`);
            } else {
                card.setAttribute('aria-label', `${p.name} profile URL not added yet`);
            }

            card.innerHTML = `
                <img class="profile-logo" src="${p.logo}" alt="${p.name} logo" loading="lazy">
                <span class="p-name">${p.name}</span>
                <span class="p-desc">${p.desc}</span>
                <span class="p-go">${valid ? 'Visit profile ↗' : 'Add profile URL'}</span>
            `;

            const logo = card.querySelector('.profile-logo');
            logo.addEventListener('error', () => {
                logo.style.display = 'none';
            });

            profileGrid.appendChild(card);
        });

        /* ========================================================
           CREDENTIAL / ACHIEVEMENT LIGHTBOX
           ======================================================== */
        const credentialLightbox = document.getElementById('credentialLightbox');
        const credentialModalIssuer = document.getElementById('credentialModalIssuer');
        const credentialModalTitle = document.getElementById('credentialModalTitle');
        const credentialGalleryImage = document.getElementById('credentialGalleryImage');
        const credentialGalleryCount = document.getElementById('credentialGalleryCount');
        const credentialModalLearning = document.getElementById('credentialModalLearning');
        const credentialModalClose = document.getElementById('credentialModalClose');
        const credentialGalleryPrev = document.getElementById('credentialGalleryPrev');
        const credentialGalleryNext = document.getElementById('credentialGalleryNext');

        let currentCredential = null;
        let currentCredentialImage = 0;

        function renderCredentialImage() {
            if (!currentCredential) return;
            const images = currentCredential.images || [];
            const total = images.length;

            if (!total) {
                credentialGalleryImage.removeAttribute('src');
                credentialGalleryImage.alt = 'No certificate image added';
            } else {
                credentialGalleryImage.src = images[currentCredentialImage] || '';
                credentialGalleryImage.alt = `${currentCredential.title} certificate ${currentCredentialImage + 1}`;
            }

            credentialGalleryCount.textContent = total > 1 ? `${currentCredentialImage + 1} / ${total}` : '';
            credentialGalleryPrev.disabled = total <= 1;
            credentialGalleryNext.disabled = total <= 1;
        }

        function openCredentialModal(item) {
            currentCredential = item;
            currentCredentialImage = 0;
            credentialModalIssuer.textContent = item.issuer || 'Credential';
            credentialModalTitle.textContent = item.title || 'Certificate';
            credentialModalLearning.innerHTML = `<strong>What I gained:</strong> ${item.learning || 'Credential details will be added here.'}`;
            renderCredentialImage();
            credentialLightbox.classList.add('open');
            credentialLightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
            document.body.style.overflow = 'hidden';

        }

        function openAchievementModal(item) {
            openCredentialModal({
                issuer: item.issuer,
                title: item.title,
                images: item.images || [item.image],
                learning: item.description
            });
        }

        function closeCredentialModal() {
            credentialLightbox.classList.remove('open');
            credentialLightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');
            document.body.style.overflow = '';
            currentCredential = null;
        }

        function stepCredentialImage(direction) {
            if (!currentCredential) return;
            const total = currentCredential.images?.length || 0;
            if (total <= 1) return;
            currentCredentialImage = (currentCredentialImage + direction + total) % total;
            renderCredentialImage();
        }

        credentialModalClose.addEventListener('click', closeCredentialModal);
        credentialGalleryPrev.addEventListener('click', () => stepCredentialImage(-1));
        credentialGalleryNext.addEventListener('click', () => stepCredentialImage(1));

        credentialLightbox.addEventListener('click', event => {
            if (event.target === credentialLightbox) closeCredentialModal();
        });

        document.addEventListener('keydown', event => {
            if (!credentialLightbox.classList.contains('open')) return;
            if (event.key === 'Escape') closeCredentialModal();
            if (event.key === 'ArrowLeft') stepCredentialImage(-1);
            if (event.key === 'ArrowRight') stepCredentialImage(1);
        });

        /* ========================================================
           HERO CANVAS — "engineering core" signature visual
           ======================================================== */
        (function heroCanvas() {
            const canvas = document.getElementById('heroCanvas');
            const ctx = canvas.getContext('2d');
            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches;
            let w, h, dpr;
            let nodes = [];
            const NODE_COUNT = window.innerWidth < 700 ? 20 : 46;
            let mouse = { x: -9999, y: -9999 };

            function resize() {
                w = canvas.parentElement.clientWidth;
                h = canvas.parentElement.clientHeight;
                dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = w * dpr; canvas.height = h * dpr;
                canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }
            function initNodes() {
                nodes = [];
                for (let i = 0; i < NODE_COUNT; i++) {
                    nodes.push({
                        x: Math.random() * w, y: Math.random() * h,
                        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
                        r: Math.random() < 0.15 ? 2.6 : 1.6,
                        violet: Math.random() < 0.22
                    });
                }
            }
            function step() {
                if (document.hidden) return;
                if (window.aeroStrikeGameOpen) {
                    requestAnimationFrame(step);
                    return;
                }
                ctx.clearRect(0, 0, w, h);
                // connections
                for (let i = 0; i < nodes.length; i++) {
                    for (let j = i + 1; j < nodes.length; j++) {
                        const a = nodes[i], b = nodes[j];
                        const dx = a.x - b.x, dy = a.y - b.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 130) {
                            ctx.strokeStyle = `rgba(93,231,255,${(1 - dist / 130) * 0.22})`;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                        }
                    }
                    // mouse connection
                    const dxm = nodes[i].x - mouse.x, dym = nodes[i].y - mouse.y;
                    const dm = Math.sqrt(dxm * dxm + dym * dym);
                    if (dm < 160) {
                        ctx.strokeStyle = `rgba(155,140,255,${(1 - dm / 160) * 0.35})`;
                        ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                    }
                }
                // nodes
                nodes.forEach(n => {
                    if (!prefersReduced) {
                        n.x += n.vx; n.y += n.vy;
                        if (n.x < 0 || n.x > w) n.vx *= -1;
                        if (n.y < 0 || n.y > h) n.vy *= -1;
                    }
                    ctx.beginPath();
                    ctx.fillStyle = n.violet ? 'rgba(155,140,255,0.9)' : 'rgba(93,231,255,0.9)';
                    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                    ctx.fill();
                });
                if (!prefersReduced) requestAnimationFrame(step);
            }
            document.addEventListener('visibilitychange', () => { if (!document.hidden && !prefersReduced) step(); });
            window.addEventListener('resize', () => { resize(); initNodes(); if (prefersReduced) step(); });
            canvas.parentElement.addEventListener('mousemove', (e) => {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
            });
            canvas.parentElement.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
            resize(); initNodes(); step();
        })();

        /* ========================================================
           LAB 1 — SORTING VISUALIZER
           ======================================================== */
        (function sortLab() {
            const canvas = document.getElementById('sortCanvas');
            const ctx = canvas.getContext('2d');
            let data = [];
            let running = false;

            function resize() {
                const w = canvas.parentElement.clientWidth;
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = w * dpr; canvas.height = 260 * dpr;
                canvas.style.width = w + 'px'; canvas.style.height = '260px';
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }
            function shuffle() {
                const n = 32;
                data = Array.from({ length: n }, () => Math.floor(Math.random() * 90) + 10);
                draw();
            }
            function draw(highlight) {
                const w = canvas.clientWidth, h = 260;
                ctx.clearRect(0, 0, w, h);
                const bw = w / data.length;
                data.forEach((v, i) => {
                    const barH = (v / 100) * (h - 20);
                    ctx.fillStyle = highlight && (i === highlight[0] || i === highlight[1]) ? '#5DE7FF' : '#17212B';
                    ctx.strokeStyle = '#263342';
                    ctx.fillRect(i * bw + 2, h - barH, bw - 4, barH);
                    ctx.strokeRect(i * bw + 2, h - barH, bw - 4, barH);
                });
            }
            function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
            async function bubbleSort() {
                if (running) return;
                running = true;
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                const delay = reduced ? 0 : 22;
                for (let i = 0; i < data.length; i++) {
                    for (let j = 0; j < data.length - i - 1; j++) {
                        draw([j, j + 1]);
                        if (delay) await sleep(delay);
                        if (data[j] > data[j + 1]) {
                            [data[j], data[j + 1]] = [data[j + 1], data[j]];
                            draw([j, j + 1]);
                            if (delay) await sleep(delay);
                        }
                    }
                }
                draw();
                running = false;
            }
            document.getElementById('sortShuffle').addEventListener('click', () => { if (!running) shuffle(); });
            document.getElementById('sortRun').addEventListener('click', bubbleSort);
            window.addEventListener('resize', () => { resize(); draw(); });
            resize(); shuffle();
        })();

        /* ========================================================
           LAB 2 — SIMULATED TRAFFIC LOG (cybersecurity visualizer)
           ======================================================== */
        (function netLab() {
            const logEl = document.getElementById('netLog');
            const ips = ['10.0.0.14', '10.0.0.22', '192.168.1.8', '172.16.0.4', '10.0.0.31'];
            const paths = ['/login', '/api/users', '/dashboard', '/checkout', '/admin', '/api/search?q=%27--'];
            const events = [
                { type: 'ok', text: (ip, p) => `GET ${p} from ${ip} → 200 OK` },
                { type: 'ok', text: (ip, p) => `POST /login from ${ip} → 200 OK (valid session)` },
                { type: 'warn', text: (ip, p) => `Repeated failed logins from ${ip} → rate-limit triggered` },
                { type: 'bad', text: (ip, p) => `GET ${p} from ${ip} → flagged: possible SQL injection pattern` },
                { type: 'bad', text: (ip, p) => `POST /admin from ${ip} → flagged: unauthorized access attempt` },
                { type: 'warn', text: (ip, p) => `Unusual traffic volume from ${ip} → added to watchlist` }
            ];
            let timer = null;
            function addLine() {
                const ev = events[Math.floor(Math.random() * events.length)];
                const ip = ips[Math.floor(Math.random() * ips.length)];
                const p = paths[Math.floor(Math.random() * paths.length)];
                const div = document.createElement('div');
                div.className = ev.type;
                const t = new Date().toLocaleTimeString();
                div.textContent = `[${t}] ` + ev.text(ip, p);
                logEl.prepend(div);
                while (logEl.children.length > 40) logEl.removeChild(logEl.lastChild);
            }
            document.getElementById('netRun').addEventListener('click', () => {
                if (timer) return;
                addLine();
                timer = setInterval(addLine, 900);
                setTimeout(() => { clearInterval(timer); timer = null; }, 9000);
            });
            document.getElementById('netReset').addEventListener('click', () => {
                clearInterval(timer); timer = null; logEl.innerHTML = '';
            });
        })();
        /* ========================================================
           SYSTEM STACK
           SOFTWARE opens AeroStrike.
           SECURITY opens the paired Phantom-Droid cybersecurity demo.
           HARDWARE retains its existing active-state behavior.
           AI is injected and managed by AI/chessmind/portfolio-integration.js.
           ======================================================== */
        const systemNodes = document.querySelectorAll('.system-node');
        const softwareNode = document.querySelector('.system-node-software');

        const aerostrikeModal = document.getElementById('aerostrikeModal');
        const aerostrikeFrame = document.getElementById('aerostrikeFrame');
        const aerostrikeClose = document.getElementById('aerostrikeClose');

        let aerostrikeLastFocused = null;

        function openAeroStrike() {
            if (!aerostrikeModal || !aerostrikeFrame) return;

            aerostrikeLastFocused = document.activeElement;
            const gamePath = aerostrikeFrame.dataset.src || 'games/aerostrike/build/web/index.html';
            const gameUrl = window.location.protocol === 'file:'
                ? 'http://127.0.0.1:8080/'
                : new URL(gamePath, document.baseURI).href;

            if (aerostrikeFrame.getAttribute('src') !== gameUrl) {
                loadDemo(aerostrikeFrame, gameUrl);
            }

            aerostrikeModal.classList.add('open');
            aerostrikeModal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('aerostrike-open');
            window.aeroStrikeGameOpen = true;
            window.setTimeout(() => aerostrikeClose?.focus(), 0);
        }

        function closeAeroStrike() {
            if (!aerostrikeModal || !aerostrikeFrame) return;

            aerostrikeModal.classList.remove('open');
            aerostrikeModal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('aerostrike-open');
            window.aeroStrikeGameOpen = false;
            aerostrikeFrame.src = 'about:blank';
            aerostrikeLastFocused?.focus?.();
        }

        systemNodes.forEach(node => {
            node.addEventListener('click', () => {
                systemNodes.forEach(item => item.classList.remove('active'));
                if (node.dataset.system === 'hardware') {
                    document.querySelector('[data-domain="automation"]').click();
                }
                if (node === softwareNode) {
                    openAeroStrike();
                    return;
                }
                node.classList.add('active');
            });
        });

        aerostrikeClose?.addEventListener('click', closeAeroStrike);
        aerostrikeModal?.addEventListener('click', event => {
            if (event.target === aerostrikeModal) closeAeroStrike();
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && aerostrikeModal?.classList.contains('open')) {
                closeAeroStrike();
            }
        });

        document.querySelectorAll('a[download="Suyash-Shukla-Resume.pdf"]').forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                const directDownload = document.createElement('a');
                directDownload.href = link.href;
                directDownload.download = 'Suyash-Shukla-Resume.pdf';
                directDownload.style.display = 'none';
                document.body.appendChild(directDownload);
                directDownload.click();
                directDownload.remove();
            });
        });

        /* ========================================================
           ASSOCIATIONS / LEADERSHIP / CAMPUS LIFE
           The first three entries are the featured associations. Additional
           events, outreach and campus-life items appear only after Read More.
           Add future hackathons/certifications/participations to this array.
           ======================================================== */

        const ASSOCIATION_ITEMS = [
            {
                slug: 'cyber-iq-2026', type: 'Event', secondaryTypes: ['Leadership'],
                badge: 'Quiz · 2026', title: 'Cyber IQ 2026', role: 'Organizer', period: '2026',
                summary: 'I organized a cybersecurity quiz where teams worked through questions together before submitting their answers.',
                tags: ['Cybersecurity', 'Quiz'],
                gallery: ['media/assets/associations/events/cyber-iq/1.webp', 'media/assets/associations/events/cyber-iq/2.webp'],
                clip: 'media/assets/associations/events/cyber-iq/quiz.mp4',
                sections: [
                    { title: 'Inside the quiz', body: 'In this 12-second silent clip, teams lean over their desks to compare answers as the quiz moves into another round.' }
                ]
            },
            {
                slug: 'cyberx-symposium', type: 'Event', secondaryTypes: ['Leadership'],
                badge: 'Symposium · 2026', title: 'CyberHEX Symposium', role: 'Organizer', period: '2026',
                summary: 'I organized the CyberHEX symposium. These photographs bring together the students and guests who took part.',
                tags: ['Cybersecurity', 'Symposium'],
                gallery: [1, 2, 3, 4].map(n => 'media/assets/associations/events/cyberx/' + n + '.webp'),
                sections: [
                    { title: 'People behind the event', body: 'The gallery pairs smaller team portraits with a group photograph of the symposium participants.' }
                ]
            },
            {
                slug: 'e-waste-awareness', type: 'Outreach', secondaryTypes: ['Event'],
                badge: 'Outreach · JET Club', title: 'E-Waste Awareness Drive', role: 'Participant · JET Club', period: '2025',
                summary: 'I took part in a campus drive on how to dispose of old electronics responsibly.',
                tags: ['Electronics', 'Sustainability'],
                gallery: ['media/assets/associations/events/e-waste/post.webp'],
                sections: [
                    { title: 'Campus collaboration', body: 'The Green Spartans Association at St. Joseph’s University organized the drive with Naari Circuit. JET Club joined as one of the student partners.' },
                    { title: 'Photo and event report', body: 'Green Spartans Association · @greenspartans_sju on Instagram.' }
                ]
            },
            {
                slug: 'ieee-robotics-automation-society',
                type: 'Association',
                secondaryTypes: ['Leadership'],
                badge: 'Association · 2026 — Present',
                title: 'IEEE Robotics and Automation Society',
                role: 'Head of Logistics',
                period: '2026 — Present',
                summary: 'Head of Logistics for the IEEE Robotics and Automation Society, with responsibility centered on the operational side of robotics and automation activities.',
                tags: ['Robotics', 'Automation', 'Leadership', 'Logistics'],
                gallery: [
                    'media/assets/associations/ieee-ras/01.webp',
                    'media/assets/associations/ieee-ras/02.webp',
                    'media/assets/associations/ieee-ras/03.webp',
                    ],
                sections: [
                    { title: 'Association', body: 'IEEE Robotics and Automation Society' },
                    { title: 'Role & period', body: 'Head of Logistics · 2026 — Present' },
                    {
                        title: 'Role scope',
                        body: 'The logistics role sits on the operational side of the society: planning activity requirements, coordinating practical arrangements, keeping communication moving between teams, and supporting the smooth execution of robotics and automation activities.'
                    },
                    {
                        title: 'Leadership focus',
                        body: [
                            'Operational planning and coordination for society activities.',
                            'Supporting event readiness through timelines, requirements and communication.',
                            'Working with members and teams so technical activities can run with the required logistical support.',
                            'Connecting planning work with the larger leadership and community goals of the society.'
                        ]
                    },
                    {
                        title: 'Learning',
                        body: 'The role is building practical leadership around coordination, communication, planning, responsibility and execution in a student technical community.'
                    }
                ]
            },
            {
                slug: 'jet-club-electronics-community',
                type: 'Association',
                badge: 'Student Association · Completed',
                title: 'JET Club · Electronics Community',
                role: 'Editor · 2024 · Social Media Head · 2025 · Two-year association',
                period: '2024 — 2025 · Completed',
                summary: 'A two-year association with JET Club during B.Sc., including the Social Media Head role in 2025, completed before signing off from the club.',
                tags: ['Electronics', 'Embedded', 'Robotics', 'Social Media', 'Community'],
                gallery: [
                    'media/assets/associations/jet-club/social.webp',
                    'media/assets/associations/jet-club/01.webp',
                    'media/assets/associations/jet-club/02.webp',
                    'media/assets/associations/jet-club/03.webp',
                    'media/assets/associations/jet-club/04.webp',
                    'media/assets/associations/jet-club/05.webp',
                    'media/assets/associations/jet-club/06.webp',
                    'media/assets/associations/jet-club/07.webp',

                    'media/assets/associations/jet-club/09.webp',
                    'media/assets/associations/jet-club/10.webp',
                    'media/assets/associations/jet-club/11.webp'
                ],
                sections: [
                    { title: 'Association', body: 'JET Club · Electronics Community, St. Joseph’s University' },
                    { title: 'From the club feed', body: 'As editor and later social media head, I worked on how we shared club events with students. The first image collects posts and reels from the JET Club feed, including Shock Fest countdowns, an expert talk and committee introductions.' },
                    { title: 'Role & period', body: 'Two-year association during B.Sc. · Editor in 2024 · Social Media Head in 2025 · Completed' },
                    {
                        title: 'Contribution',
                        body: 'During the Social Media Head phase, the focus was on building visibility around club activities and making the digital presence reflect the energy of the work happening on campus. This included content strategy, poster rollouts, reel campaigns, countdowns, live coverage and post-event highlights.'
                    },
                    {
                        title: 'Shock Fest',
                        body: 'As Social Media Manager of the JET Club Core Committee, Shock Fest became a practical exercise in digital event communication. The work covered planning the content flow, promoting the event before it happened, maintaining live visibility, and creating post-event highlights after execution.'
                    },
                    {
                        title: 'Leadership & coordination',
                        body: 'The role involved managing visibility while the wider team handled event execution. It strengthened the ability to coordinate with different people, work around event timelines and turn an activity into a coherent story for an audience.'
                    },
                    {
                        title: 'Learning',
                        body: 'The strongest takeaway from the club period was that communication and marketing are not only promotion; they are also storytelling, consistency, coordination and community building.'
                    }
                ]
            },
            {
                slug: 'cyber-hex',
                type: 'Association',
                secondaryTypes: ['Leadership'],
                badge: 'Association · 2026 — Present',
                title: 'CyberHEX',
                role: 'Technical Lead · Cybersecurity Community',
                period: '2026 — Present',
                summary: 'Technical Lead in the cybersecurity community of the college, focused on technical direction, learning activities and community-facing initiatives.',
                tags: ['Cybersecurity', 'Technical Lead', 'Community', 'Leadership'],
                gallery: [
                    'media/assets/associations/cyber-hex/01.webp',
                    'media/assets/associations/cyber-hex/02.webp',
                    'media/assets/associations/cyber-hex/03.webp',
                    'media/assets/associations/cyber-hex/04.webp',
                    'media/assets/associations/cyber-hex/05.webp',
                    'media/assets/associations/cyber-hex/06.webp'
                ],
                sections: [
                    { title: 'Association', body: 'CyberHEX · Cybersecurity Community' },
                    { title: 'Role & period', body: 'Technical Lead · 2026 — Present' },
                    {
                        title: 'Technical leadership',
                        body: 'The Technical Lead role is centered on shaping the technical side of the community: helping structure learning-oriented activities, supporting technical planning, and connecting cybersecurity concepts with practical student engagement.'
                    },
                    {
                        title: 'Community activities',
                        body: [
                            'Planning and supporting cybersecurity-focused sessions and activities.',
                            'Technical contribution to CTF-oriented learning and problem-solving formats.',
                            'Supporting workshops, seminars and cybersecurity awareness initiatives.',
                            'Helping create a community where students can learn, experiment and collaborate around cybersecurity.'
                        ]
                    },
                    {
                        title: 'Leadership focus',
                        body: 'The position combines technical responsibility with student-community leadership: communicating clearly, working with a team, helping structure activities and keeping the technical side aligned with the purpose of the club.'
                    },
                    {
                        title: 'Learning',
                        body: 'The role is developing technical leadership, communication, coordination, event planning and the ability to translate cybersecurity topics into activities that students can engage with.'
                    }
                ]
            },


            {
                slug: 'chanakya-pleiades-paradox',
                type: 'Leadership',
                secondaryTypes: ['Event'],
                badge: 'Leadership · Event Judge',
                title: 'Chanakya — The Pleiades Paradox',
                role: 'Event Judge',
                period: '2026',
                summary: 'Served as a judge for Chanakya: The Pleiades Paradox, evaluating participant presentations and ideas around space advertising, orbital displays, commercialization strategy, and the engineering, legal and economic dimensions of space-based media.',
                tags: ['Event Judge', 'Space Technology', 'Innovation', 'Evaluation', 'Commercialization'],
                gallery: [
                    'media/assets/associations/leadership/chanakya/01.webp',
                    'media/assets/associations/leadership/chanakya/02.webp',
                    'media/assets/associations/leadership/chanakya/03.webp',
                    'media/assets/associations/leadership/chanakya/04.webp',
                    'media/assets/associations/leadership/chanakya/05.webp',
                    'media/assets/associations/leadership/chanakya/06.webp'
                ],
                sections: [
                    { title: 'Role', body: 'Served as a judge for Chanakya: The Pleiades Paradox, reviewing participant ideas and presentations as part of the event evaluation process.' },
                    { title: 'Event Focus', body: 'The event explored the concept of space advertising, including orbital display systems, formation flying, commercialization models, legal considerations, and the broader economics of space-based media.' },
                    { title: 'Judging Experience', body: 'The judging experience involved assessing how participants approached the technical, strategic, and commercial dimensions of the problem and communicated their proposed solutions.' },
                    { title: 'Key Takeaway', body: 'The experience brought together technical reasoning, innovation assessment, and real-world commercialization thinking in the context of an emerging space-technology concept.' }
                ]
            },

            /* ========================= EVENTS ========================= */
            {
                slug: 'occupier-connect-2026',
                type: 'Event',
                badge: 'Event · 2026',
                title: 'Occupier Connect 2026 · Human by Design',
                role: 'Attendee · Embassy REIT',
                period: '2026',
                summary: 'Attended Occupier Connect 2026 and explored perspectives on AI, automation and evolving talent strategies shaping the future of work.',
                tags: ['Event', 'Networking', 'AI', 'Automation', 'Future of Work'],
                gallery: ['media/assets/associations/events/occupier-connect/01.webp', 'media/assets/associations/events/occupier-connect/02.webp',
                    'media/assets/associations/events/occupier-connect/04.webp', 'media/assets/associations/events/occupier-connect/05.webp', 'media/assets/associations/events/occupier-connect/06.webp'
                ],
                sections: [
                    { title: 'Event', body: 'Occupier Connect 2026 · Human by Design, hosted by Embassy REIT' },
                    { title: 'Experience', body: 'The event provided exposure to how AI, automation and changing talent strategies are influencing the future of work, with insights shared by industry leaders.' },
                    { title: 'Key takeaway', body: 'As an Electronics and Computer Science student, the experience helped connect technical learning with the wider skills, mindset and adaptability expected in an AI-driven working environment.' }
                ]
            },
            {
                slug: 'global-degrees-education-fair',
                type: 'Event',
                badge: 'Event · Global Degrees',
                title: 'Global Degrees · Global Education Fair',
                role: 'Attendee · Bengaluru',
                period: '2026',
                summary: 'Explored global higher-education opportunities and interacted with representatives from 100+ international universities.',
                tags: ['Global Education', 'Study Abroad', 'Networking', 'Learning'],
                gallery: ['media/assets/associations/events/global-degrees/01.webp', 'media/assets/associations/events/global-degrees/02.webp', 'media/assets/associations/events/global-degrees/03.webp',],
                sections: [
                    { title: 'Event', body: 'Global Degrees education fair in Bengaluru.' },
                    { title: 'Experience', body: 'Interacted with representatives from 100+ international universities across countries including the USA, UK, Germany, Australia and France.' },
                    { title: 'What I explored', body: 'The conversations covered higher-education opportunities abroad, scholarship options, visa processes and possible career pathways.' },
                    { title: 'Learning', body: 'The event helped build greater clarity around international academic options and the kind of planning required to evaluate future study and career pathways.' }
                ]
            },
            {
                slug: 'india-electronics-week-iotshow-2026',
                type: 'Event',
                badge: 'Event · 2026',
                title: 'India Electronics Week 2026 · IOTshow 2026',
                role: 'Attendee · KTPO Convention Centre',
                period: '2026',
                summary: 'Explored the evolving Indian electronics ecosystem across embedded systems, IoT, AI-driven industrial solutions and semiconductor technologies.',
                tags: ['Electronics', 'IoT', 'Embedded Systems', 'AI', 'Semiconductor'],
                gallery: ['media/assets/associations/events/india-electronics-week/01.webp', 'media/assets/associations/events/india-electronics-week/02.webp',
                    'media/assets/associations/events/india-electronics-week/03.webp', 'media/assets/associations/events/india-electronics-week/04.webp',
                    'media/assets/associations/events/india-electronics-week/05.webp'],
                sections: [
                    { title: 'Event', body: 'India Electronics Week 2026 and IOTshow 2026 at the KTPO Convention Centre.' },
                    { title: 'Experience', body: 'Visited an ecosystem filled with innovators, startups, engineers and industry leaders working across electronics, embedded systems, IoT, automation, AI-driven industrial solutions and semiconductor technologies.' },
                    { title: 'Key takeaway', body: 'The experience reinforced that engineering is not limited to theory; practical problem solving, scalable implementation and continuous learning from the wider technology ecosystem are equally important.' },
                    { title: 'Connection to my journey', body: 'As a student of Electronics and Computer Science, seeing technologies operating beyond classroom concepts provided a clearer view of the direction of the industry and the areas in which I want to contribute.' }
                ]
            },
            {
                slug: 'iisc-open-day-2026',
                type: 'Event',
                badge: 'Event · 2026',
                title: 'IISc Open Day 2026',
                role: 'Attendee · Indian Institute of Science',
                period: '2026',
                summary: 'Visited IISc Open Day to explore research, innovation and the work being carried out across science and technology.',
                tags: ['IISc', 'Research', 'Innovation', 'Science', 'Technology'],
                gallery: ['media/assets/associations/events/iisc-open-day/01.webp', 'media/assets/associations/events/iisc-open-day/02.webp',
                    'media/assets/associations/events/iisc-open-day/04.webp', 'media/assets/associations/events/iisc-open-day/03.webp'],
                sections: [
                    { title: 'Event', body: 'IISc Open Day 2026 in Bengaluru.' },
                    { title: 'Experience', body: 'Explored the campus, interacted with researchers and learned more about ongoing work across science and technology.' },
                    { title: 'Learning', body: 'The visit offered a stronger sense of how research environments operate and how curiosity, experimentation and innovation contribute to long-term technological progress.' }
                ]
            },
            {
                slug: 'open-day-26-elixir-smart-frame',
                type: 'Campus Life',
                badge: 'Campus Life · Open Day 2026',
                title: 'SJU Open Day ’26 · ELIXIR',
                role: 'Project Presenter · Smart Frame',
                period: '2026',
                summary: 'Presented the Smart Frame browser-based IoT photo management system and interacted with faculty, students and visitors during the project showcase.',
                tags: ['Open Day', 'IoT', 'ESP32', 'Project Showcase', 'Presentation'],
                gallery: ['media/assets/associations/events/open-day-elixir/01.webp', 'media/assets/associations/events/open-day-elixir/02.webp', 'media/assets/associations/events/open-day-elixir/03.webp',
                    'media/assets/associations/events/open-day-elixir/04.webp',
                    'media/assets/associations/events/open-day-elixir/05.webp'],
                sections: [
                    { title: 'Event', body: 'Open Day ’26 – ELIXIR at St. Joseph’s University, Bengaluru.' },
                    { title: 'Project presented', body: 'Smart Frame: A Browser-Based IoT Photo Management System using ESP32.' },
                    { title: 'What I presented', body: 'Explained the ESP32 web server and browser-based dashboard, wireless image management, SD card storage and IoT communication.' },
                    { title: 'Interaction & learning', body: 'The showcase involved discussions with faculty members, students and visitors, answering questions, receiving feedback and translating a technical system into a clear demonstration for people with different backgrounds.' },
                    { title: 'Outcome', body: 'The experience strengthened both technical communication and presentation skills while showing how embedded systems, web technologies and IoT can be combined into a practical system.' }
                ]
            },


            {
                slug: 'kicad-hardware-design-workshop',
                type: 'Campus Life',
                badge: 'Campus Life · Hardware Design Workshop',
                title: 'Exploring Hardware Design with KiCad',
                role: 'Workshop Participant',
                period: '2026',
                summary: 'Attended a hands-on KiCad workshop at Mount Carmel College, Bengaluru, exploring schematic design, footprint assignment, PCB layout, and the workflow used to translate electronic designs into functional circuit boards.',
                tags: ['KiCad', 'PCB Design', 'Hardware Design', 'Electronics', 'Embedded Systems'],
                gallery: [
                    'media/assets/associations/campus-life/kicad/01.webp',
                    'media/assets/associations/campus-life/kicad/02.webp',
                    'media/assets/associations/campus-life/kicad/03.webp'
                ],
                sections: [
                    { title: 'Workshop', body: 'Exploring Hardware Design with KiCad through a practical introduction to PCB design and electronic hardware development.' },
                    { title: 'What I Learned', body: 'Worked through the fundamentals of schematic creation, footprint assignment, and PCB layout using KiCad.' },
                    { title: 'Practical Exposure', body: 'The workshop provided hands-on exposure to how electronic components are organized in a schematic and developed into a physical PCB layout.' },
                    { title: 'Takeaway', body: 'The experience strengthened my understanding of the connection between electronics theory, hardware design, and real-world PCB development.' }
                ]
            },

            {
                slug: 'shock-fest-sju',
                type: 'Event',
                badge: 'Event · JET Club',
                title: 'Shock Fest · SJU',
                role: 'Social Media Manager · JET Club Core Committee',
                period: '2025',
                summary: 'Managed the digital visibility of Shock Fest through content strategy, campaigns, live coverage and post-event storytelling.',
                tags: ['Shock Fest', 'JET Club', 'Social Media', 'Event Marketing', 'Student Leadership'],
                gallery: ['media/assets/associations/events/shock-fest/01.webp', 'media/assets/associations/events/shock-fest/02.webp', 'media/assets/associations/events/shock-fest/03.webp'],
                sections: [
                    { title: 'Event', body: 'Shock Fest at St. Joseph’s University.' },
                    { title: 'Role', body: 'Social Media Manager of the JET Club Core Committee.' },
                    { title: 'Contribution', body: 'Handled content strategy, poster rollouts, reel campaigns, countdowns, live coverage and post-event highlights to build and maintain digital engagement around the fest.' },
                    { title: 'Learning', body: 'The experience reinforced that event marketing is more than promotion; it is storytelling, consistency, audience engagement and building a digital identity that reflects the energy of an event.' }
                ]
            },
            {
                slug: 'leela-palace-networking-event',
                type: 'Event',
                badge: 'Event · Networking',
                title: 'Leela Palace · Networking Event',
                role: 'Attendee',
                period: '2026 · Name/details to be updated',
                summary: 'A networking event attended at The Leela Palace. The exact event title and deeper write-up can be added when the event details are available.',
                tags: ['Networking', 'Event', 'Campus Life'],
                gallery: ['media/assets/associations/events/leela-palace/01.webp', 'media/assets/associations/events/leela-palace/02.webp',
                    'media/assets/associations/events/leela-palace/03.webp', 'media/assets/associations/events/leela-palace/04.webp', 'media/assets/associations/events/leela-palace/05.webp'],
                sections: [
                    { title: 'Event', body: 'Networking event attended at The Leela Palace, Bengaluru.' },
                    { title: 'Details', body: 'The exact event name and additional event-specific details are intentionally left open so they can be replaced with the final information later.' }
                ]
            },

            /* ========================= OUTREACH ========================= */
            {
                slug: 'rural-outreach-camp',
                type: 'Outreach',
                badge: 'Outreach · Campus Life',
                title: 'Rural Outreach Camp',
                role: 'Student Outreach Participant',
                period: 'Campus Life',
                summary: 'Participated in a rural outreach activity as part of campus life and community engagement.',
                tags: ['Outreach', 'Community', 'Service', 'Campus Life'],
                gallery: ['media/assets/associations/outreach/rural-outreach/01.webp',  ],
                sections: [
                    { title: 'Activity', body: 'Rural Outreach Camp.' },
                    { title: 'Participation', body: 'Took part in an outreach-focused campus activity aimed at engaging beyond the university environment and understanding community-facing work.' },
                    { title: 'Learning', body: 'The experience added a people-focused dimension to campus life by emphasizing communication, participation and the value of contributing outside the formal classroom setting.' }
                ]
            },
            {
                slug: 'government-school-student-outreach',
                type: 'Outreach',
                badge: 'Outreach · Teaching',
                title: 'Government School Student Outreach',
                role: 'Student Volunteer · Teaching Activity',
                period: 'Campus Life',
                summary: 'Participated in an outreach activity involving teaching and interacting with government school students.',
                tags: ['Outreach', 'Teaching', 'Community', 'Student Engagement'],
                gallery: ['media/assets/associations/outreach/government-school/01.webp', 'media/assets/associations/outreach/government-school/02.webp',
                    'media/assets/associations/outreach/government-school/03.webp', 'media/assets/associations/outreach/government-school/04.webp',
                    'media/assets/associations/outreach/government-school/05.webp'],
                sections: [
                    { title: 'Activity', body: 'Government school student outreach and teaching activity.' },
                    { title: 'Contribution', body: 'Participated in teaching students and engaging with them in a community-oriented learning environment.' },
                    { title: 'Learning', body: 'The activity reinforced the importance of explaining ideas clearly, adapting communication to the audience and treating knowledge-sharing as a two-way learning experience.' }
                ]
            },

            /* ========================= CAMPUS LIFE ========================= */

            {
                slug: 'convocation-2026',
                type: 'Campus Life',
                badge: 'Campus Life · Convocation 2026',
                title: 'Convocation 2026',
                role: 'Graduate · St. Joseph’s University',
                period: '2026',
                summary: 'Convocation 2026 marking the completion of the B.Sc. Electronics & Computer Science journey at St. Joseph’s University.',
                tags: ['Convocation', '2026', 'St. Joseph’s University', 'Campus Life'],
                gallery: ['media/assets/associations/campus-life/convocation/01.webp',
                    'media/assets/associations/campus-life/convocation/02.webp',
                    'media/assets/associations/campus-life/convocation/03.webp',
                    'media/assets/associations/campus-life/convocation/04.webp',
                    'media/assets/associations/campus-life/convocation/05.webp',
                    'media/assets/associations/campus-life/convocation/06.webp',
                    'media/assets/associations/campus-life/convocation/07.webp',
                    'media/assets/associations/campus-life/convocation/08.webp'],
                sections: [
                    { title: 'Milestone', body: 'Convocation 2026 at St. Joseph’s University.' },
                    { title: 'Academic journey', body: 'A campus milestone marking the completion of the B.Sc. Electronics & Computer Science phase of my academic journey.' },
                    { title: 'Reflection', body: 'A transition point from undergraduate study into the next phase of work and postgraduate learning in Artificial Intelligence and Cyber Security.' }
                ]
            },
            {
                slug: 'msc-ai-cybersecurity-orientation',
                type: 'Campus Life',
                badge: 'Campus Life · M.Sc. 2026',
                title: 'M.Sc. AI & Cyber Security · Orientation',
                role: 'Participant · Team-building activity',
                period: '2026',
                summary: 'Started the M.Sc. Artificial Intelligence & Cyber Security journey with an orientation day combining faculty interaction, team-building and collaborative problem solving.',
                tags: ['M.Sc.', 'AI', 'Cyber Security', 'Teamwork', 'Leadership'],
                gallery: ['media/assets/associations/campus-life/msc-orientation/01.webp', 'media/assets/associations/campus-life/msc-orientation/02.webp',
                    'media/assets/associations/campus-life/msc-orientation/03.webp',
                ],
                sections: [
                    { title: 'Experience', body: 'The orientation included interaction with Dr. Denzil Lobo and faculty members, along with activities focused on leadership, personal growth and collaboration.' },
                    { title: 'Team-building challenge', body: 'Our team had to construct the tallest and strongest tower using limited resources. The team built a tower measuring 132 cm, the tallest among the teams, and secured the winning position.' },
                    { title: 'Learning', body: 'The activity highlighted collaboration, planning, communication and leadership, while also making the beginning of the M.Sc. journey more connected through teamwork and shared experiences.' }
                ]
            }
        ];

        const FEATURED_ASSOCIATION_COUNT = 6;
        const associationGrid = document.getElementById('associationGrid');
        const associationFilters = document.getElementById('associationFilters');
        const associationMoreButton = document.getElementById('associationMoreButton');
        const associationMoreNote = document.getElementById('associationMoreNote');
        const associationDetailOverlay = document.getElementById('associationDetailOverlay');
        const associationDetailClose = document.getElementById('associationDetailClose');
        const associationDetailTitle = document.getElementById('associationDetailTitle');
        const associationDetailKicker = document.getElementById('associationDetailKicker');
        const associationDetailRole = document.getElementById('associationDetailRole');
        const associationDetailMeta = document.getElementById('associationDetailMeta');
        const associationDetailSections = document.getElementById('associationDetailSections');
        const associationDetailPhoto = document.getElementById('associationDetailPhoto');
        const associationGalleryPlaceholder = document.getElementById('associationGalleryPlaceholder');
        const associationGalleryCount = document.getElementById('associationGalleryCount');
        const associationGalleryPrev = document.getElementById('associationGalleryPrev');
        const associationGalleryNext = document.getElementById('associationGalleryNext');
        const associationDetailThumbs = document.getElementById('associationDetailThumbs');
        const associationDetailPanel = associationDetailOverlay.querySelector('.association-detail');

        let currentAssociation = null;
        let currentAssociationImages = [];
        let currentAssociationImageIndex = 0;
        let activeAssociationFilter = 'all';
        let associationsExpanded = false;

        function associationTypeLabel(type) {
            const map = {
                all: 'All',
                Association: 'Associations',
                Leadership: 'Leadership',
                'Campus Life': 'Campus Life',
                Event: 'Events',
                Hackathon: 'Hackathons',
                Outreach: 'Outreach',
                Certification: 'Certifications',
                Participation: 'Participation'
            };
            return map[type] || type;
        }

        function associationMatchesType(item, type) {
            return item.type === type || (Array.isArray(item.secondaryTypes) && item.secondaryTypes.includes(type));
        }

        function associationHasType(type) {
            return ASSOCIATION_ITEMS.some(item => associationMatchesType(item, type));
        }

        function renderAssociationFilters() {
            const preferredTypes = [
                'Association',
                'Leadership',
                'Campus Life',
                'Event',
                'Hackathon',
                'Outreach',
                'Certification',
                'Participation'
            ];

            const availableTypes = preferredTypes.filter(type => associationHasType(type));

            associationFilters.innerHTML = [
                `<button class="association-filter ${activeAssociationFilter === 'all' ? 'active' : ''}" type="button" data-association-filter="all">All</button>`,
                ...availableTypes.map(type => `
                    <button class="association-filter ${activeAssociationFilter === type ? 'active' : ''}" type="button" data-association-filter="${type}">
                        ${associationTypeLabel(type)}
                    </button>
                `)
            ].join('');

            associationFilters.querySelectorAll('[data-association-filter]').forEach(button => {
                button.addEventListener('click', () => {
                    activeAssociationFilter = button.dataset.associationFilter || 'all';
                    renderAssociationFilters();
                    renderAssociations();
                });
            });
        }

        function updateAssociationMoreButton() {
            const hasMore = ASSOCIATION_ITEMS.length > FEATURED_ASSOCIATION_COUNT;
            associationMoreButton.hidden = !hasMore;
            associationMoreNote.hidden = !hasMore;
            if (!hasMore) return;

            associationMoreButton.setAttribute('aria-expanded', String(associationsExpanded));
            associationMoreButton.textContent = associationsExpanded ? 'Show Less ↑' : 'Read More ↗';
            associationMoreNote.textContent = associationsExpanded
                ? 'Showing all association, leadership, campus-life, event, hackathon and outreach entries.'
                : 'More entries are available after Read More.';
        }

        function createAssociationCard(item, index) {
            const card = document.createElement('article');
            card.className = 'association-card';
            card.dataset.associationSlug = item.slug;
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Open ${item.title} details`);

            card.innerHTML = `
                <div class="association-card-media">
                    <div class="association-media-placeholder" aria-hidden="true"></div>
                    <img src="${item.gallery?.[0] || ''}" alt="${item.title}" loading="lazy" hidden>
                    <span class="association-card-overlay-label">${associationTypeLabel(item.type)}</span>
                </div>

                <div class="association-card-body">
                    <div class="association-card-top">
                        <span class="association-index">${String(index + 1).padStart(2, '0')}</span>
                        <span class="association-open">Open details ↗</span>
                    </div>

                    <span class="badge">${item.badge}</span>
                    <h3>${item.title}</h3>
                    <div class="association-role">${item.role}</div>
                    <p>${item.summary}</p>

                    <div class="association-tags">
                        ${(item.tags || []).map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            `;

            const image = card.querySelector('img');
            const placeholder = card.querySelector('.association-media-placeholder');

            const showPhoto = () => {
                image.hidden = false;
                placeholder.hidden = true;
            };
            const showFallback = () => {
                image.hidden = true;
                placeholder.hidden = false;
            };

            if (image && image.getAttribute('src')) {
                image.addEventListener('load', showPhoto, { once: true });
                image.addEventListener('error', showFallback, { once: true });

                if (image.complete) {
                    if (image.naturalWidth > 0) showPhoto();
                    else showFallback();
                }
            } else {
                showFallback();
            }

            card.addEventListener('click', () => openAssociationDetail(item, true));
            card.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openAssociationDetail(item, true);
                }
            });

            return card;
        }

        function renderAssociations() {
            const pool = ASSOCIATION_ITEMS;
            const filtered = activeAssociationFilter === 'all'
                ? pool
                : pool.filter(item => associationMatchesType(item, activeAssociationFilter));

            // Show recent events alongside the three club profiles.
            // Category filters remain available and can reveal their full category
            // even before Read More is pressed.
            const visibleItems = activeAssociationFilter === 'all' && !associationsExpanded
                ? filtered.slice(0, FEATURED_ASSOCIATION_COUNT)
                : filtered;

            associationGrid.innerHTML = '';

            if (!visibleItems.length) {
                associationGrid.innerHTML = `
                    <div class="association-empty">No entries are currently added to this category.</div>
                `;
                updateAssociationMoreButton();
                return;
            }

            visibleItems.forEach((item, index) => {
                const card = createAssociationCard(item, index);
                associationGrid.appendChild(card);
            });

            updateAssociationMoreButton();
        }

        function associationPhotoExists(src, index) {
            return new Promise(resolve => {
                if (!src) {
                    resolve(null);
                    return;
                }

                const probe = new Image();
                probe.onload = () => resolve({ src, index });
                probe.onerror = () => resolve(null);
                probe.src = src;
            });
        }

        async function prepareAssociationGallery(item) {
            const checks = await Promise.all((item.gallery || []).map((src, index) => associationPhotoExists(src, index)));
            return checks.filter(Boolean).map(result => result.src);
        }

        function renderAssociationDetailSections(item) {
            associationDetailMeta.innerHTML = `
                <span class="tag">${associationTypeLabel(item.type)}</span>
                <span class="tag">${item.period}</span>
                ${(item.tags || []).slice(0, 6).map(tag => `<span class="tag">${tag}</span>`).join('')}
            `;

            associationDetailSections.innerHTML = (item.sections || []).map(section => `
                <section class="association-detail-section">
                    <h4>${section.title}</h4>
                    ${Array.isArray(section.body)
                    ? `<ul>${section.body.map(point => `<li>${point}</li>`).join('')}</ul>`
                    : `<p>${section.body}</p>`}
                </section>
            `).join('');
        }

        function renderAssociationGallery() {
            const hasImages = currentAssociationImages.length > 0;
            const total = currentAssociationImages.length;

            associationDetailPhoto.hidden = !hasImages;
            associationGalleryPlaceholder.hidden = hasImages;
            associationGalleryCount.textContent = hasImages ? `${currentAssociationImageIndex + 1} / ${total}` : '';

            associationGalleryPrev.disabled = !hasImages || total < 2;
            associationGalleryNext.disabled = !hasImages || total < 2;

            if (hasImages) {
                const src = currentAssociationImages[currentAssociationImageIndex];
                associationDetailPhoto.src = src;
                associationDetailPhoto.alt = `${currentAssociation.title} — photo ${currentAssociationImageIndex + 1}`;
            }

            associationDetailThumbs.innerHTML = hasImages
                ? currentAssociationImages.map((src, index) => `
                    <button class="association-detail-thumb ${index === currentAssociationImageIndex ? 'active' : ''}"
                            type="button"
                            data-association-photo-index="${index}"
                            aria-label="Show photo ${index + 1}">
                        <img src="${src}" alt="" loading="lazy">
                    </button>
                `).join('')
                : '';

            associationDetailThumbs.querySelectorAll('[data-association-photo-index]').forEach(button => {
                button.addEventListener('click', () => {
                    showAssociationImage(Number(button.dataset.associationPhotoIndex), true);
                });
            });
        }

        function scrollAssociationDetailToTop() {
            if (associationDetailPanel) {
                associationDetailPanel.scrollTo({ top: 0, behavior: 'smooth' });
            }
            associationDetailOverlay.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function showAssociationImage(index, scrollToTop = false) {
            if (!currentAssociationImages.length) return;
            const total = currentAssociationImages.length;
            currentAssociationImageIndex = (index + total) % total;
            renderAssociationGallery();
            if (scrollToTop) scrollAssociationDetailToTop();
        }

        function setAssociationDetailHash(slug) {
            if (window.location.hash === `#association/${slug}`) return;
            history.pushState({ association: slug }, '', `#association/${slug}`);
        }

        function clearAssociationDetailHash() {
            if (window.location.hash.startsWith('#association/')) {
                history.pushState({}, '', `${window.location.pathname}${window.location.search}`);
            }
        }

        async function openAssociationDetail(item, updateHash = false) {
            document.getElementById('associationsArchive').open = true;
            currentAssociation = item;

            associationDetailKicker.textContent = item.badge;
            associationDetailTitle.textContent = item.title;
            associationDetailRole.textContent = item.role;
            renderAssociationDetailSections(item);
            if (item.clip) {
                const video = document.createElement('video');
                video.src = item.clip;
                video.controls = true;
                video.playsInline = true;
                video.preload = 'metadata';
                video.setAttribute('aria-label', item.title + ' — teams answering questions, silent clip');
                video.style.cssText = 'display:block;width:min(100%,320px);max-height:55vh;margin:1rem auto;border-radius:12px;background:#111';
                associationDetailSections.appendChild(video);
            }

            currentAssociationImages = [];
            currentAssociationImageIndex = 0;
            renderAssociationGallery();

            associationDetailOverlay.classList.add('open');
            associationDetailOverlay.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');

            const oldScrollY = window.scrollY;
            document.body.dataset.associationScrollY = String(oldScrollY);
            document.body.style.overflow = 'hidden';

            if (updateHash) setAssociationDetailHash(item.slug);
            scrollAssociationDetailToTop();

            const images = await prepareAssociationGallery(item);

            if (!currentAssociation || currentAssociation.slug !== item.slug) return;

            currentAssociationImages = images;
            currentAssociationImageIndex = 0;
            renderAssociationGallery();

        }

        function closeAssociationDetail(updateHash = true) {
            associationDetailSections.querySelector('video')?.pause();
            associationDetailOverlay.classList.remove('open');
            associationDetailOverlay.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');

            const scrollY = Number(document.body.dataset.associationScrollY || 0);
            document.body.style.overflow = '';

            if (scrollY) window.scrollTo(0, scrollY);

            currentAssociation = null;
            currentAssociationImages = [];
            currentAssociationImageIndex = 0;

            if (updateHash) clearAssociationDetailHash();
        }

        function openAssociationFromHash() {
            const prefix = '#association/';
            if (!window.location.hash.startsWith(prefix)) return;

            const slug = decodeURIComponent(window.location.hash.slice(prefix.length));
            const item = ASSOCIATION_ITEMS.find(entry => entry.slug === slug);
            if (item) {
                associationsExpanded = true;
                activeAssociationFilter = 'all';
                renderAssociationFilters();
                renderAssociations();
                openAssociationDetail(item, false);
            }
        }

        associationMoreButton.addEventListener('click', () => {
            associationsExpanded = !associationsExpanded;
            activeAssociationFilter = 'all';
            renderAssociationFilters();
            renderAssociations();
            updateAssociationMoreButton();
        });

        associationGalleryPrev.addEventListener('click', () => showAssociationImage(currentAssociationImageIndex - 1));
        associationGalleryNext.addEventListener('click', () => showAssociationImage(currentAssociationImageIndex + 1));

        associationDetailPhoto.addEventListener('click', () => {
            if (currentAssociationImages.length) scrollAssociationDetailToTop();
        });

        associationDetailClose.addEventListener('click', () => closeAssociationDetail(true));

        associationDetailOverlay.addEventListener('click', event => {
            if (event.target === associationDetailOverlay) closeAssociationDetail(true);
        });

        window.addEventListener('popstate', () => {
            if (window.location.hash.startsWith('#association/')) {
                openAssociationFromHash();
            } else if (associationDetailOverlay.classList.contains('open')) {
                closeAssociationDetail(false);
            }
        });

        window.addEventListener('hashchange', openAssociationFromHash);

        document.addEventListener('keydown', event => {
            if (!associationDetailOverlay.classList.contains('open')) return;

            if (event.key === 'Escape') {
                closeAssociationDetail(true);
            } else if (event.key === 'ArrowLeft') {
                showAssociationImage(currentAssociationImageIndex - 1);
            } else if (event.key === 'ArrowRight') {
                showAssociationImage(currentAssociationImageIndex + 1);
            }
        });

        renderAssociationFilters();
        renderAssociations();
        updateAssociationMoreButton();
        openAssociationFromHash();

        /* ========================================================
           PHANTOM-DROID LIVE CYBERSECURITY DEMO
           One portfolio click opens two coordinated tabs:
           viewer/receiver + sender. The remote application creates
           one temporary session and uses its existing consent gates.
           ======================================================== */
        /*
           Phantom-Droid launch contract
           -----------------------------
           The CyberQR application itself is left untouched. The portfolio only
           orchestrates the entry point:

           1. Open the normal CyberQR launcher in TWO tabs so visitors see the
              same first screen they see when opening the Render URL directly.
           2. Keep the two tabs on the SAME launch token.
           3. After a short visual handoff, move tab A into the existing quick
              host bootstrap and tab B into the existing quick guest bootstrap.
           4. A repeated click focuses the existing pair instead of creating a
              second receiver session.

           This does not change QR generation, signaling, WebRTC or consent
           logic inside Phantom-Droid.
        */
        let cyberDemoPair = { host: null, sender: null };
        let cyberDemoLaunchPending = false;

        function isLiveCyberTab(tab) {
            try {
                return Boolean(tab && !tab.closed);
            } catch {
                return false;
            }
        }

        function focusCyberTab(tab) {
            if (!isLiveCyberTab(tab)) return;
            try { tab.focus(); } catch { /* ignore cross-origin focus restrictions */ }
        }

        function makeCyberLaunchToken() {
            if (window.crypto && typeof window.crypto.randomUUID === 'function') {
                return window.crypto.randomUUID().replace(/-/g, '');
            }
            if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
                return Array.from(window.crypto.getRandomValues(new Uint8Array(24)))
                    .map(byte => byte.toString(16).padStart(2, '0')).join('');
            }
            return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`
                .replace(/[^A-Za-z0-9_-]/g, '')
                .slice(0, 48);
        }

        function openCybersecurityDemo() {
            if (!confirm("This screen-sharing demo opens two tabs on a third-party service. If you grant permission, the receiving tab can see the content you select. Choose a non-sensitive tab and use Stop sharing to end the session. Continue?")) return;
            const help = document.getElementById('pairHelp');
            help.hidden = false;
            help.scrollIntoView({block:'nearest',behavior:'instant'});
            const demoOrigin = 'https://phantom-droid-screen-share.onrender.com';
            const launcherUrl = `${demoOrigin}/`;
            const quickUrl = `${demoOrigin}/cyber/quick.html`;

            /*
               Do not create a new pair when the current pair is already open.
               This is the important fix for the "receiver opens again" problem.
            */
            if (isLiveCyberTab(cyberDemoPair.host) || isLiveCyberTab(cyberDemoPair.sender)) {
                focusCyberTab(cyberDemoPair.host);
                focusCyberTab(cyberDemoPair.sender);
                return;
            }

            if (cyberDemoLaunchPending) return;
            cyberDemoLaunchPending = true;

            const launchToken = makeCyberLaunchToken();
            const hostUrl = `${quickUrl}#role=host&launch=${encodeURIComponent(launchToken)}`;
            const senderUrl = `${quickUrl}#role=guest&launch=${encodeURIComponent(launchToken)}`;

            /*
               First open the real CyberQR home page twice. This restores the
               familiar "Create viewer session / Join existing session" screen
               for both tabs instead of jumping straight to host.html.
            */
            let hostTab = null;
            let senderTab = null;
            try {
                hostTab = window.open(launcherUrl, '_blank');
                senderTab = window.open(launcherUrl, '_blank');
            } catch {
                hostTab = null;
                senderTab = null;
            }

            if (!hostTab || !senderTab) {
                try { if (hostTab && !hostTab.closed) hostTab.close(); } catch {}
                try { if (senderTab && !senderTab.closed) senderTab.close(); } catch {}
                cyberDemoLaunchPending = false;
                window.setTimeout(() => {
                    window.alert(
                        'Phantom-Droid needs two tabs for the live cybersecurity demo. ' +
                        'Please allow pop-ups for this portfolio site and click Cybersecurity again.'
                    );
                }, 60);
                return;
            }

            cyberDemoPair = { host: hostTab, sender: senderTab };
            focusCyberTab(hostTab);

            /*
               Keep the launcher visible briefly. Then the same two tabs enter
               the existing secure quick-pair flow using one shared launch token.
            */
            window.setTimeout(() => {
                cyberDemoLaunchPending = false;

                try {
                    if (isLiveCyberTab(hostTab)) hostTab.location.href = hostUrl;
                } catch {
                    // A popup/COOP boundary may block script navigation; the tab
                    // remains usable and the visitor can continue from the launcher.
                }

                try {
                    if (isLiveCyberTab(senderTab)) senderTab.location.href = senderUrl;
                } catch {
                    // Same graceful fallback as above.
                }
            }, 1400);
        }

        document.getElementById('hidePairHelp').addEventListener('click', () => {
            document.getElementById('pairHelp').hidden = true;
            securityDemoNode.focus();
        });
        const securityDemoNode = document.querySelector('.system-node-security');
        securityDemoNode?.addEventListener('click', () => {
            document.querySelectorAll('.system-node').forEach(item => item.classList.remove('active'));
            securityDemoNode.classList.add('active');
            openCybersecurityDemo();
        });

        /* ========================================================
           WHO I AM — INTERACTIVE DOMAIN ROUTING
           Electronics -> JET Club association
           Industrial -> Electrical Design & Commissioning experience
           IoT/Embedded -> SJU Open Day Smart Frame showcase
           Software/Data -> AeroStrike pinball
           AI/ML -> ChessMind
           Cybersecurity -> Cybersecurity projects
           ======================================================== */
        (function setupWhoAmRouting() {
            const flowNodes = document.querySelectorAll('[data-flow-target]');
            if (!flowNodes.length) return;

            const scrollToExperience = slug => {
                document.getElementById('experienceArchive').open = true;
                const entry = document.querySelector(`.tl-item[data-experience-slug="${slug}"]`);
                if (!entry) return;

                if (!entry.classList.contains('open')) {
                    entry.classList.add('open');
                    entry.querySelector('.tl-body').inert = false;
                    entry.querySelector('.experience-open-target').setAttribute('aria-expanded','true');
                    const toggle = entry.querySelector('.tl-toggle');
                    if (toggle) toggle.textContent = '−';
                }

                window.requestAnimationFrame(() => {
                    entry.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    const target = entry.querySelector('.experience-open-target');
                    if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 450);
                });
            };

            const openAssociationBySlug = slug => {
                const item = ASSOCIATION_ITEMS.find(entry => entry.slug === slug);
                if (!item) return;

                associationsExpanded = true;
                activeAssociationFilter = 'all';
                renderAssociationFilters();
                renderAssociations();
                openAssociationDetail(item, true);
            };

            const openProjectDomain = domain => {
                document.querySelectorAll('.filter-chip').forEach(chip => {
                    chip.classList.toggle('active', chip.dataset.filter === domain);
                });
                document.querySelectorAll('.domain-card').forEach(card => {
                    card.classList.toggle('active', card.dataset.domain === domain);
                });
                renderProjects(domain);
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };

            flowNodes.forEach(node => {
                node.addEventListener('click', () => {
                    switch (node.dataset.flowTarget) {
                        case 'electronics':
                            openAssociationBySlug('jet-club-electronics-community');
                            break;
                        case 'industrial':
                            scrollToExperience('lohia-corp-limited');
                            break;
                        case 'iot':
                            openAssociationBySlug('open-day-26-elixir-smart-frame');
                            break;
                        case 'software':
                            document.querySelector('.system-node-software')?.click();
                            break;
                        case 'ai':
                            document.querySelector('.system-node-ai')?.click();
                            break;
                        case 'cyber':
                            openProjectDomain('cyber');
                            openCybersecurityDemo();
                            break;
                    }
                });
            });
        })();

;        /* ================= CHESSMIND AI CONTROLLER ================= */
        (() => {
            const aiNode = document.querySelector('.system-node-ai');
            const modal = document.getElementById('chessmindModal');
            const frame = document.getElementById('chessmindFrame');
            const close = document.getElementById('chessmindClose');
            const nodes = document.querySelectorAll('.system-node');
            let lastFocused = null;
            if (!aiNode || !modal || !frame || !close) return;
            const url = () => window.location.protocol === 'file:'
                ? 'http://127.0.0.1:8080/AI/chessmind/web/index.html'
                : new URL(frame.dataset.src || 'AI/chessmind/web/index.html?v=20261227-1', document.baseURI).href;
            function openChessMind() {
                lastFocused = document.activeElement;
                const src = url();
                if (frame.getAttribute('src') !== src) loadDemo(frame, src);
                nodes.forEach(n => n.classList.remove('active')); aiNode.classList.add('active');
                modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
                document.body.classList.add('chessmind-open'); window.chessMindOpen = true;
                window.setTimeout(() => close.focus(), 0);
            }
            function closeChessMind() {
                modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
                document.body.classList.remove('chessmind-open'); window.chessMindOpen = false;
                frame.src = 'about:blank'; aiNode.classList.remove('active');
                if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
            }
            aiNode.addEventListener('click', openChessMind); close.addEventListener('click', closeChessMind);
            modal.addEventListener('click', e => { if (e.target === modal) closeChessMind(); });
            document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeChessMind(); });
        })();

// Keep keyboard focus in the topmost open dialog, including nested photo viewers.
(() => {
    const stack = [];
    const controls = 'button:not(:disabled),a[href],input,select,iframe,[tabindex="0"]';
    const roots = document.querySelectorAll('#mobileMenu,#modalOverlay,#projectPhotoLightbox,#experienceLightbox,#credentialLightbox,#associationDetailOverlay,#aerostrikeModal,#chessmindModal');
    for (const root of roots) {
        const observer = new MutationObserver(() => {
            const index = stack.findIndex(entry => entry.root === root);
            if (root.classList.contains('open')) {
                if (index >= 0) return;
                stack.push({root, previous: document.activeElement});
                root.querySelector('[id*="Close"]')?.focus({preventScroll:true});
            } else if (index >= 0) {
                const [entry] = stack.splice(index,1);
                entry.previous?.focus({preventScroll:true});
            }
        });
        observer.observe(root,{attributes:true,attributeFilter:['class']});
    }
    document.addEventListener('keydown', event => {
        const root = stack.at(-1)?.root;
        if (!root) return;
        if (event.key === 'Escape') {
            event.stopImmediatePropagation();
            root.querySelector('[id*="Close"]')?.click();
        } else if (event.key === 'Tab') {
            const items = [...root.querySelectorAll(controls)].filter(el => el.getClientRects().length);
            const next = items.indexOf(document.activeElement) + (event.shiftKey ? -1 : 1);
            if (next < 0 || next >= items.length || !root.contains(document.activeElement)) {
                event.preventDefault();
                items.at(event.shiftKey ? -1 : 0)?.focus();
            }
        }
    },true);
})();

function setImageSize(image, src) {
    if (imageSizes[src]) [image.width, image.height] = imageSizes[src];
}

function loadDemo(frame, url) {
    const wrap = frame.parentElement;
    wrap.querySelector('.demo-message')?.remove();
    const status = document.createElement('div');
    status.className = 'demo-message';
    status.setAttribute('role','status');
    status.textContent = 'Loading ' + frame.title + '…';
    wrap.append(status);
    const unavailable = () => {
        status.textContent = 'The demo is taking longer than expected.';
        const retry = document.createElement('button');
        retry.className = 'btn btn-ghost';
        retry.textContent = 'Try again';
        retry.onclick = () => loadDemo(frame, url);
        status.append(retry);
    };
    const timeout = setTimeout(unavailable, 15000);
    frame.onload = () => {
        clearTimeout(timeout);
        if (frame.getAttribute('src') !== url) return;
        try {
            if (frame.contentDocument && !frame.contentDocument.body?.childElementCount) return unavailable();
        } catch { return unavailable(); }
        status.remove();
        if (frame.id === 'aerostrikeFrame') {
            setTimeout(() => {
                if (frame.getAttribute('src') !== url || wrap.querySelector('.demo-message')) return;
                const transfer = frame.contentDocument?.getElementById('transfer');
                if (transfer?.getClientRects().length && frame.contentDocument.body.innerText.includes('Loading, please wait')) {
                    const notice = document.createElement('div');
                    notice.className = 'demo-message demo-delay';
                    notice.textContent = 'Pinball is still loading. Check your connection or reopen the demo to retry.';
                    notice.setAttribute('role','status');
                    wrap.append(notice);
                    const timer = setInterval(() => {
                        if (!notice.isConnected || !transfer.getClientRects().length || frame.getAttribute('src') !== url) {
                            notice.remove();
                            clearInterval(timer);
                        }
                    }, 1000);
                }
            }, 25000);
        }
    };
    frame.src = url;
}
