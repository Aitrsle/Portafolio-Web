// =====================================
// 1. ELEMENTOS PRINCIPALES
// =====================================

const themeButton = document.getElementById("themeButton");
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

const progressBar = document.getElementById("progressBar");
const toast = document.getElementById("toast");


// =====================================
// 2. MODO OSCURO Y CLARO
// =====================================

const savedTheme = localStorage.getItem("portfolio-theme");

document.documentElement.dataset.theme = savedTheme || "dark";

const ICON = name => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;


function updateThemeIcon() {

    if (document.documentElement.dataset.theme === "light") {
        themeButton.innerHTML = ICON("moon");
    } else {
        themeButton.innerHTML = ICON("sun");
    }

}

updateThemeIcon();


themeButton.addEventListener("click", () => {

    const currentTheme = document.documentElement.dataset.theme;

    const newTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.dataset.theme = newTheme;

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeIcon();

});


// =====================================
// 3. MENÚ PARA MÓVILES
// =====================================

menuButton.addEventListener("click", () => {

    nav.classList.toggle("open");

    const isOpen = nav.classList.contains("open");

    menuButton.innerHTML = ICON(isOpen ? "close" : "menu");

    menuButton.setAttribute("aria-expanded", isOpen);

});


// CERRAR MENÚ AL PULSAR UN ENLACE

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.innerHTML = ICON("menu");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 4. BARRA DE PROGRESO
// =====================================

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    let progress = 0;

    if (documentHeight > 0) {
        progress = (scrollTop / documentHeight) * 100;
    }

    progressBar.style.width = progress + "%";

}, { passive: true });


// =====================================
// 5. ANIMACIONES AL HACER SCROLL
// =====================================

const revealElements = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    observer.observe(element);

});


// =====================================
// 6. FILTROS DE PROYECTOS
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // QUITAR SELECCIÓN ANTERIOR

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // ACTIVAR BOTÓN

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;


        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {

                card.classList.remove("hidden");

                // Mostrar tarjetas que antes estaban ocultas

                if (card.classList.contains("reveal")) {
                    card.classList.add("visible");
                }

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// =====================================
// 7. DESPLEGABLES DE PROYECTOS
// =====================================

const projectDetails = document.querySelectorAll(
    ".project-details > details"
);


projectDetails.forEach(detail => {

    detail.addEventListener("toggle", () => {

        // CERRAR LOS DEMÁS PROYECTOS

        if (detail.open) {

            projectDetails.forEach(otherDetail => {

                if (otherDetail !== detail) {
                    otherDetail.open = false;
                }

            });

        }

    });

});


// =====================================
// 8. DESPLEGABLES DE HABILIDADES
// =====================================

const skillDetails = document.querySelectorAll(".skill-dropdown");


skillDetails.forEach(detail => {

    detail.addEventListener("toggle", () => {

        if (detail.open) {

            skillDetails.forEach(otherDetail => {

                if (otherDetail !== detail) {
                    otherDetail.open = false;
                }

            });

        }

    });

});


// =====================================
// 9. EFECTO 3D EN TARJETAS
// =====================================

const cards = document.querySelectorAll(
    ".project-card, .about-card"
);


const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


cards.forEach(card => {

    card.addEventListener("mousemove", event => {

        if (reducedMotion.matches) {
            return;
        }

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 18;
        const rotateY = (x - centerX) / 18;

        card.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


// =====================================
// 10. BRILLO QUE SIGUE AL RATÓN
// =====================================

const visualCards = document.querySelectorAll(
    ".project-card, .skill-dropdown, .github-banner"
);


visualCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", x + "px");

        card.style.setProperty("--mouse-y", y + "px");

    });

});


// =====================================
// 11. APARICIÓN ESCALONADA
// =====================================

const animatedGroups = document.querySelectorAll(
    ".projects-grid, .about-cards, .timeline"
);


animatedGroups.forEach(group => {

    const children = group.querySelectorAll(
        ".project-card, .about-card, .timeline-item"
    );

    children.forEach((element, index) => {

        element.style.transitionDelay = (index * 0.12) + "s";

    });

});


// =====================================
// 12. EFECTO DE ESCRITURA
// =====================================

const typingElement = document.getElementById("typingText");


if (typingElement && !reducedMotion.matches) {

    const phrases = [
        "Estudiante de DAM",
        "Developer in progress",
        "Apasionado por la tecnología",
        "Aprendiendo cada día"
    ];

    let phraseIndex = 0;
    let letterIndex = 0;
    let deleting = false;


    function typeEffect() {

        const phrase = phrases[phraseIndex];

        if (deleting) {

            letterIndex--;

        } else {

            letterIndex++;

        }

        typingElement.textContent =
            phrase.substring(0, letterIndex);


        // ESPERAR CUANDO TERMINA UNA FRASE

        if (!deleting && letterIndex === phrase.length) {

            deleting = true;

            setTimeout(typeEffect, 1600);

            return;

        }


        // PASAR A LA SIGUIENTE FRASE

        if (deleting && letterIndex === 0) {

            deleting = false;

            phraseIndex = (phraseIndex + 1) % phrases.length;

        }

        setTimeout(typeEffect, deleting ? 45 : 85);

    }


    setTimeout(typeEffect, 1200);

}


// =====================================
// 13. COPIAR ENLACE DE GITHUB
// =====================================

const copyButton = document.getElementById("copyButton");


copyButton.addEventListener("click", async () => {

    const githubUrl = "https://github.com/Aitrsle";

    try {

        await navigator.clipboard.writeText(githubUrl);

        showToast("¡Enlace copiado correctamente!");

    } catch (error) {

        showToast("Mi perfil: github.com/Aitrsle");

    }

});


// =====================================
// 14. MOSTRAR MENSAJE TEMPORAL
// =====================================

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// =====================================
// 15. AÑO AUTOMÁTICO
// =====================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =====================================
// 16. DETECTAR SECCIÓN ACTUAL
// =====================================

const sections = document.querySelectorAll("main section[id]");


window.addEventListener("scroll", () => {

    let currentSection = "inicio";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}, { passive: true });


// =====================================
// 17. EVITAR EFECTOS 3D EN MÓVILES
// =====================================

if (window.matchMedia("(hover: none)").matches) {

    cards.forEach(card => {

        card.style.transform = "none";

    });

}


// =====================================
// EXTRA · EXPERIENCIA VISUAL
// =====================================
(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DEV = "assets/icons/";   // logos locales (sin depender de ninguna CDN)
    // [nombre, archivo, color, invertir en tema claro]
    const TECH = [
        ["Python","python.svg","#4B8BBE"],["Java","java.svg","#F89820"],
        ["HTML5","html5.svg","#F06529"],["CSS3","css3.svg","#2D9CDB"],
        ["Kotlin","kotlin.svg","#A97BFF"],["PHP","php.svg","#8892BF"],
        ["MySQL","mysql.svg","#4AA3DF"],["Docker","docker.svg","#2496ED"],
        ["Laravel","laravel.svg","#FF2D20"],["Flutter","flutter.svg","#54C5F8"],
        ["Supabase","supabase.svg","#3ECF8E"],["MongoDB","mongodb.svg","#47A248"],
        ["Git","git.svg","#F1502F"],["GitHub","github.svg","#A0A8BD",1],
        ["VS Code","vscode.svg","#2B9AF3"],["IntelliJ","intellij.svg","#FF4F8B"],
        ["Vercel","vercel.svg","#A0A8BD",1]
    ];

    // ---------- Paletas + favicon dinámico ----------
    const vars = ["--green","--blue","--purple","--pink","--yellow"];
    let cols = [];
    function readCols() { const cs = getComputedStyle(root); cols = vars.map(v => cs.getPropertyValue(v).trim()); }
    const palBtns = document.querySelectorAll("#palette button");
    function setPalette(p) {
        root.dataset.palette = p; localStorage.setItem("portfolio-palette", p);
        palBtns.forEach(b => b.classList.toggle("on", b.dataset.p === p));
        readCols();
    }
    palBtns.forEach(b => b.addEventListener("click", () => { setPalette(b.dataset.p); confetti(40, b.getBoundingClientRect()); }));
    themeButton.addEventListener("click", () => setTimeout(readCols, 50));
    setPalette(localStorage.getItem("portfolio-palette") || "neon");

    // ---------- Loader ----------
    const loader = document.getElementById("loader"), lc = document.getElementById("loaderCount"), lb = document.getElementById("loaderBar");
    let n = 0;
    const tick = setInterval(() => {
        n = Math.min(100, n + 4 + Math.random() * 6);
        lc.textContent = Math.floor(n) + "%"; lb.style.width = n + "%";
        if (n >= 100) { clearInterval(tick); setTimeout(() => loader.classList.add("done"), 250); }
    }, reduce ? 5 : 45);
    setTimeout(() => loader.classList.add("done"), 4000);

    // ---------- Fondo de partículas ----------
    const bg = document.getElementById("bg"), bx = bg.getContext("2d");
    let P = [], mx = -999, my = -999;
    function resize() {
        bg.width = innerWidth; bg.height = innerHeight;
        P = Array.from({ length: Math.min(85, (innerWidth * innerHeight / 17000) | 0) }, () => ({
            x: Math.random() * bg.width, y: Math.random() * bg.height,
            vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6, k: Math.random() * 5 | 0
        }));
    }
    resize(); addEventListener("resize", resize);
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    function drawBg() {
        bx.clearRect(0, 0, bg.width, bg.height);
        for (const p of P) {
            const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
            if (d < 140) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > bg.width) p.vx *= -1;
            if (p.y < 0 || p.y > bg.height) p.vy *= -1;
        }
        for (let i = 0; i < P.length; i++) {
            const a = P[i];
            bx.globalAlpha = .8; bx.fillStyle = cols[a.k];
            bx.beginPath(); bx.arc(a.x, a.y, 2.2, 0, 6.283); bx.fill();
            for (let j = i + 1; j < P.length; j++) {
                const b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 120) { bx.globalAlpha = (1 - d / 120) * .35; bx.strokeStyle = cols[a.k]; bx.beginPath(); bx.moveTo(a.x, a.y); bx.lineTo(b.x, b.y); bx.stroke(); }
            }
            const dm = Math.hypot(a.x - mx, a.y - my);
            if (dm < 170) { bx.globalAlpha = (1 - dm / 170) * .6; bx.strokeStyle = cols[(a.k + 2) % 5]; bx.beginPath(); bx.moveTo(a.x, a.y); bx.lineTo(mx, my); bx.stroke(); }
        }
        requestAnimationFrame(drawBg);
    }
    if (!reduce) drawBg();

    // ---------- Cursor personalizado ----------
    if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce) {
        document.body.classList.add("has-cursor");
        const dot = document.getElementById("cursorDot"), ring = document.getElementById("cursorRing");
        let rx = 0, ry = 0, cx = 0, cy = 0;
        addEventListener("mousemove", e => { cx = e.clientX; cy = e.clientY; dot.style.transform = `translate(${cx}px,${cy}px)`; }, { passive: true });
        (function loop() { rx += (cx - rx) * .16; ry += (cy - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
        document.addEventListener("mouseover", e => ring.classList.toggle("big", !!e.target.closest("a,button,summary,.project-card,.chip,#universe")));
    }

    // ---------- Botones magnéticos ----------
    if (!reduce) document.querySelectorAll(".btn, .nav-contact").forEach(el => {
        el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35 - 3}px)`; });
        el.addEventListener("mouseleave", () => el.style.transform = "");
    });

    // ---------- Parallax de las tarjetas flotantes ----------
    const hv = document.querySelector(".hero-visual");
    if (hv && !reduce) {
        const fl = hv.querySelectorAll(".floating-card");
        hv.addEventListener("mousemove", e => { const r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; fl.forEach((c, i) => c.style.translate = `${x * (30 + i * 14)}px ${y * (30 + i * 14)}px`); });
        hv.addEventListener("mouseleave", () => fl.forEach(c => c.style.translate = ""));
    }

    // ---------- Marquee con logos ----------
    const mq = document.getElementById("marquee");
    const chip = t => `<div class="chip" style="--c:${t[2]}"><img class="${t[3] ? "inv" : ""}" src="${DEV + t[1]}" alt="" loading="lazy" onerror="this.outerHTML='<i>${t[0][0]}</i>'">${t[0]}</div>`;
    const row = TECH.map(chip).join("");
    mq.innerHTML = `<div class="marquee-track">${row}${row}</div>`;

    // ---------- Universo tech (física) ----------
    const cv = document.getElementById("universe"), cx2 = cv.getContext("2d");
    let W, H, live = false, drag = null, px = 0, py = 0;
    const B = TECH.map(t => { const img = new Image(); img.src = DEV + t[1]; const o = { n: t[0], c: t[2], inv: t[3], r: 30 + Math.random() * 12, x: 0, y: 0, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3, img, ok: false }; img.onload = () => o.ok = true; return o; });
    function fit() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx2.setTransform(d, 0, 0, d, 0, 0); B.forEach(b => { b.x = Math.min(Math.max(b.x || Math.random() * W, b.r), W - b.r); b.y = Math.min(Math.max(b.y || Math.random() * H, b.r), H - b.r); }); }
    fit(); addEventListener("resize", fit);
    new IntersectionObserver(e => { live = e[0].isIntersecting; if (live) step(); }).observe(cv);
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener("pointerdown", e => { const [x, y] = pos(e); drag = B.find(b => Math.hypot(b.x - x, b.y - y) < b.r); if (drag) { cv.setPointerCapture(e.pointerId); px = x; py = y; } });
    cv.addEventListener("pointermove", e => { const [x, y] = pos(e); if (drag) { drag.vx = (x - px) * .6; drag.vy = (y - py) * .6; drag.x = x; drag.y = y; px = x; py = y; } else B.forEach(b => { const d = Math.hypot(b.x - x, b.y - y); if (d < b.r + 70) { b.vx += (b.x - x) / d * .5; b.vy += (b.y - y) / d * .5; } }); });
    cv.addEventListener("pointerup", () => drag = null);
    function step() {
        if (!live) return;
        cx2.clearRect(0, 0, W, H);
        for (const b of B) {
            if (b !== drag) { b.x += b.vx; b.y += b.vy; b.vx *= .995; b.vy *= .995; const s = Math.hypot(b.vx, b.vy); if (s < .8) { b.vx *= 1.04; b.vy *= 1.04; } if (s > 14) { b.vx *= .9; b.vy *= .9; } }
            if (b.x < b.r || b.x > W - b.r) { b.vx *= -1; b.x = Math.min(Math.max(b.x, b.r), W - b.r); }
            if (b.y < b.r || b.y > H - b.r) { b.vy *= -1; b.y = Math.min(Math.max(b.y, b.r), H - b.r); }
        }
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
            const a = B[i], c = B[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1, m = a.r + c.r;
            if (d < m) { const nx = dx / d, ny = dy / d, o = (m - d) / 2; a.x -= nx * o; a.y -= ny * o; c.x += nx * o; c.y += ny * o; const k = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny; a.vx -= k * nx; a.vy -= k * ny; c.vx += k * nx; c.vy += k * ny; }
        }
        for (const b of B) {
            const g = cx2.createRadialGradient(b.x - b.r / 3, b.y - b.r / 3, 2, b.x, b.y, b.r);
            g.addColorStop(0, b.c + "66"); g.addColorStop(1, b.c + "18");
            cx2.fillStyle = g; cx2.strokeStyle = b.c; cx2.lineWidth = 2; cx2.shadowColor = b.c; cx2.shadowBlur = 14;
            cx2.beginPath(); cx2.arc(b.x, b.y, b.r, 0, 6.283); cx2.fill(); cx2.stroke(); cx2.shadowBlur = 0;
            const ic = b.r * .85;
            if (b.ok) { if (b.inv && root.dataset.theme === "light") cx2.filter = "invert(1)"; cx2.drawImage(b.img, b.x - ic / 2, b.y - ic / 2 - 5, ic, ic); cx2.filter = "none"; }
            cx2.fillStyle = getComputedStyle(root).getPropertyValue("--text"); cx2.font = "700 10px 'Bricolage Grotesque', sans-serif"; cx2.textAlign = "center";
            cx2.fillText(b.n, b.x, b.y + b.r * .55 + (b.ok ? 4 : -2));
        }
        requestAnimationFrame(step);
    }

    // ---------- Confeti ----------
    const cf = document.getElementById("confetti"), cc = cf.getContext("2d");
    let bits = [], running = false;
    function confetti(count = 120, rect) {
        if (reduce) return;
        cf.width = innerWidth; cf.height = innerHeight;
        const ox = rect ? rect.left + rect.width / 2 : innerWidth / 2, oy = rect ? rect.top + rect.height / 2 : innerHeight / 2;
        for (let i = 0; i < count; i++) { const a = Math.random() * 6.283, v = 4 + Math.random() * 9; bits.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, c: cols[i % 5], s: 5 + Math.random() * 6, r: Math.random() * 6, l: 90 + Math.random() * 40 }); }
        if (!running) { running = true; (function f() { cc.clearRect(0, 0, cf.width, cf.height); bits = bits.filter(b => b.l-- > 0); bits.forEach(b => { b.vy += .25; b.x += b.vx; b.y += b.vy; b.vx *= .99; b.r += .2; cc.save(); cc.translate(b.x, b.y); cc.rotate(b.r); cc.fillStyle = b.c; cc.globalAlpha = Math.min(1, b.l / 30); cc.fillRect(-b.s / 2, -b.s / 2, b.s, b.s * .6); cc.restore(); }); if (bits.length) requestAnimationFrame(f); else { running = false; cc.clearRect(0, 0, cf.width, cf.height); } })(); }
    }
    copyButton.addEventListener("click", () => confetti(140, copyButton.getBoundingClientRect()));
    document.querySelector(".header .logo").addEventListener("dblclick", () => confetti(160));

    // ---------- Detalles ----------
    const title = document.title;
    document.addEventListener("visibilitychange", () => document.title = document.hidden ? "¡Vuelve! 👋 " + title : title);
})();