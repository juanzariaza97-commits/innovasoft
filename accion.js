

        // Particle background configuration
        tsParticles.load("tsparticles", {
            background: {
                color: {
                    value: "#0a0a0a" // Corresponds to --dark
                }
            },
            fpsLimit: 60,
            interactivity: {
                events: {
                    onHover: {
                        enable: true,
                        mode: "grab"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 150,
                        links: {
                            opacity: 0.5
                        }
                    }
                }
            },
            particles: {
                color: {
                    value: "#ffffff"
                },
                links: {
                    color: "#ffffff",
                    distance: 150,
                    enable: true,
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: "out",
                    random: false,
                    speed: 1,
                    straight: false
                },
                number: {
                    density: {
                        enable: true,
                        area: 800
                    },
                    value: 80
                },
                opacity: {
                    value: 0.3
                },
                shape: {
                    type: "circle"
                },
                size: {
                    value: { min: 1, max: 3 }
                }
            },
            detectRetina: true
        });

        // Floating labels for contact form
        document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
            input.addEventListener('focus', () => input.removeAttribute('placeholder'));
            input.addEventListener('blur', () => input.setAttribute('placeholder', input.nextElementSibling.textContent));
        });

        let currentSlide = 0;
        let gallerySlide = 0;

        function moveCarousel(index) {
            const carousel = document.getElementById('servicesCarousel');
            const dots = document.querySelectorAll('.dot');
            
            currentSlide = index;
            carousel.style.transform = `translateX(-${index * 100}%)`;
            
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        // Auto-advance services carousel
        setInterval(() => {
            currentSlide = (currentSlide + 1) % 4;
            moveCarousel(currentSlide);
        }, 5000);

        // Gallery carousel
        function moveGallery() {
            const slides = document.querySelectorAll('.gallery-slide');
            slides.forEach(slide => slide.classList.remove('active'));
            
            gallerySlide = (gallerySlide + 1) % slides.length;
            slides[gallerySlide].classList.add('active');
        }

        setInterval(moveGallery, 4000);

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
