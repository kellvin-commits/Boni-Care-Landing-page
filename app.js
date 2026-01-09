      // Mobile Navigation Toggle
        function toggleNav() {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.toggle('active');
        }

        function closeNav() {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.remove('active');
        }

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Scroll Animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.about-card, .service-card').forEach(el => {
            observer.observe(el);
        });

        // Gallery Modal
        function openModal(element) {
            const modal = document.getElementById('modal');
            const modalImg = document.getElementById('modalImg');
            const img = element.querySelector('img');
            
            modal.classList.add('active');
            modalImg.src = img.src;
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            const modal = document.getElementById('modal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Contact Form Validation
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const formMessage = document.getElementById('formMessage');
            
            // Basic validation
            if (!name || !email || !message) {
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Please fill in all required fields.';
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Please enter a valid email address.';
                return;
            }
            
            // Success message
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
            
            // Reset form
            this.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });

        // Booking Form with WhatsApp Integration
        document.getElementById('bookingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('bookingName').value.trim();
            const email = document.getElementById('bookingEmail').value.trim();
            const phone = document.getElementById('bookingPhone').value.trim();
            const serviceType = document.getElementById('serviceType').value;
            const date = document.getElementById('bookingDate').value;
            const time = document.getElementById('bookingTime').value;
            const details = document.getElementById('bookingDetails').value.trim();
            
            // Validation
            if (!name || !email || !phone || !serviceType || !date || !time) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Create WhatsApp message
            const whatsappMessage = `Hello BoniCare! I'd like to book a service:

📋 *Service Booking Request*
👤 Name: ${name}
📧 Email: ${email}
📱 Phone: ${phone}
🔧 Service: ${serviceType}
📅 Date: ${date}
🕐 Time: ${time}
${details ? `\n📝 Details: ${details}` : ''}

Please confirm my booking. Thank you!`;
            
            // Replace with your actual WhatsApp number (format: country code + number, no + or spaces)
            const whatsappNumber = '1234567890';
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Open WhatsApp
            window.open(whatsappURL, '_blank');
            
            // Reset form
            this.reset();
        });

        // Order Tool Function
        function orderTool(toolName) {
            const whatsappMessage = `Hello BoniCare! I'm interested in ordering:

🛠️ *Tool Order Request*
📦 Product: ${toolName}

Please send me more information about availability, pricing, and delivery options.

Thank you!`;
            
            // Replace with your actual WhatsApp number
            const whatsappNumber = '1234567890';
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            
            window.open(whatsappURL, '_blank');
        }

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.style.padding = '0.5rem 5%';
            } else {
                nav.style.padding = '1rem 5%';
            }
        });