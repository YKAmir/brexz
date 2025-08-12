// Initialize Owl Carousel when document is ready
$(document).ready(function() {
    // Theme Switching Functionality
    const themeToggle = $('#theme-toggle');
    const moonIcon = 'fa-moon';
    const sunIcon = 'fa-sun';
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'dark') {
            themeToggle.find('i').removeClass(moonIcon).addClass(sunIcon);
        }
    }
    
    // Theme toggle click handler
    themeToggle.on('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Toggle icon
        const icon = themeToggle.find('i');
        if (newTheme === 'dark') {
            icon.removeClass(moonIcon).addClass(sunIcon);
        } else {
            icon.removeClass(sunIcon).addClass(moonIcon);
        }
    });

    // Owl Carousel initialization
    $(".owl-carousel").owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        smartSpeed: 1000,
        nav: false,
        dots: true,
        rtl: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            1000: {
                items: 1
            }
        }
    });

    // Contact Form Handling
    const contactForm = $('#contact-form');
    const successMessage = $('.success-message');
    const errorMessage = $('.error-message');

    contactForm.on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: $('#cf-name').val(),
            email: $('#cf-email').val(),
            subject: $('#cf-subject').val(),
            message: $('#cf-message').val()
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            errorMessage.fadeIn().delay(3000).fadeOut();
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            errorMessage.fadeIn().delay(3000).fadeOut();
            return;
        }

        // Here you would typically send the data to your server
        // For now, we'll just simulate a successful submission
        successMessage.fadeIn().delay(3000).fadeOut();
        contactForm[0].reset();
    });

    // Initialize WOW.js for animations
    new WOW().init();

    // Add smooth scrolling to contact section
    $('a[href="#contact"]').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top - 70
        }, 1000, 'easeInOutExpo');
    });

    // Add hover effects to social icons
    $('.social-icon li a').hover(
        function() {
            $(this).addClass('animated pulse');
        },
        function() {
            $(this).removeClass('animated pulse');
        }
    );

    // Hamburger Menu Toggle
    const navbar = $('.navbar');
    const navbarToggler = $('.navbar-toggler');
    const navbarNav = $('.navbar-nav');

    navbarToggler.on('click', function() {
        navbar.toggleClass('active');
        navbarNav.toggleClass('show');
    });

    // Close menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.navbar').length) {
            navbar.removeClass('active');
            navbarNav.removeClass('show');
        }
    });

    // Close menu when clicking a nav link
    $('.navbar-nav a').on('click', function() {
        navbar.removeClass('active');
        navbarNav.removeClass('show');
    });

    // Handle window resize
    $(window).on('resize', function() {
        if (window.innerWidth > 991) {
            navbar.removeClass('active');
            navbarNav.removeClass('show');
        }
    });
});
