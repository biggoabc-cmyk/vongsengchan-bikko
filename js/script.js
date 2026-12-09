
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. MOBILE MENU
    // =================================

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("show");

            menuButton.setAttribute(
                "aria-expanded",
                isOpen.toString()
            );

            menuButton.textContent = isOpen ? "✕" : "☰";

        });

        const navLinks = navigation.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("show");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.textContent = "☰";

            });

        });
    }


    // =================================
    // 2. AUTOMATIC COPYRIGHT YEAR
    // =================================

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    // =================================
    // 3. BACK TO TOP BUTTON
    // =================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // =================================
    // 4. IMAGE GALLERY LIGHTBOX
    // =================================

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeButton = document.querySelector(".lightbox-close");

    function closeLightbox() {

        if (!lightbox) {
            return;
        }

        lightbox.classList.remove("show");
        document.body.style.overflow = "";

    }

    if (lightbox && lightboxImage) {

        const galleryItems = document.querySelectorAll(".gallery-item");

        galleryItems.forEach(function (item) {

            item.addEventListener("click", function () {

                const imagePath = item.getAttribute("data-image");
                const caption = item.getAttribute("data-caption");

                if (!imagePath) {
                    return;
                }

                lightboxImage.src = imagePath;

                lightboxCaption.textContent = caption || "";

                lightbox.classList.add("show");

                document.body.style.overflow = "hidden";

            });

        });

        // Close button
        if (closeButton) {

            closeButton.addEventListener("click", closeLightbox);

        }

        // Click outside image
        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {

                closeLightbox();

            }

        });

        // Press ESC to close
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeLightbox();

            }

        });

    }



    // =================================
    // 6. HEADER SHADOW + SECTION REVEAL
    // =================================
    const header = document.querySelector(".header");
    if (header) {
        const onScroll = function () {
            header.classList.toggle("scrolled", window.scrollY > 20);
        };
        window.addEventListener("scroll", onScroll);
        onScroll();
    }

    if ("IntersectionObserver" in window) {
        document.documentElement.classList.add("js");
        const targets = document.querySelectorAll(".section-heading, .feature-card, .quality-card, .benefit-card, .info-card, .goal-card, .school-life-card, .plan-item, .timeline-item, .activity-card, .gallery-item, .hobby-card");
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
    }


    // =================================
    // 7. CONTACT FORM (opens email app)
    // =================================
    const form = document.getElementById("contactForm");
    if (form) {
        const msg = document.getElementById("formMsg");
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("cName").value.trim();
            const mail = document.getElementById("cMail").value.trim();
            const text = document.getElementById("cMsg").value.trim();
            const ok = name && /^\S+@\S+\.\S+$/.test(mail) && text;
            msg.className = "form-msg " + (ok ? "ok" : "err");
            if (!ok) {
                msg.textContent = "Vui lòng nhập đủ họ tên, email hợp lệ và nội dung.";
                return;
            }
            const subject = encodeURIComponent("Lời nhắn từ " + name);
            const body = encodeURIComponent(text + "\n\nEmail liên hệ: " + mail);
            window.location.href = "mailto:" + form.dataset.email + "?subject=" + subject + "&body=" + body;
            msg.textContent = "Cảm ơn bạn! Ứng dụng email sẽ mở để gửi thư.";
            form.reset();
        });
    }

    // =================================
    // 5. WEBSITE LOADED
    // =================================

    console.log(
        "Website VONGSENGCHAN BIKKO loaded successfully!"
    );

});
