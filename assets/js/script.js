$(document).ready(function () {
    // Navbar Scroll Effect
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('bg-white shadow-sm py-2');
            $('.navbar').removeClass('py-4 bg-transparent');
        } else {
            $('.navbar').removeClass('bg-white shadow-sm py-2');
            $('.navbar').addClass('py-4 bg-transparent');
        }
    });

    // Mobile Menu Toggle (Bootstrap handles this mostly, but custom if needed)

    // Smooth Scroll
    $('a[href^="#"]').on('click', function (event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 100
            }, 1000);
        }
    });

    // Course Filter (Simple Implementation)
    $('.filter-btn').click(function () {
        var value = $(this).attr('data-filter');
        if (value == 'all') {
            $('.course-col').show('1000');
        } else {
            $('.course-col').not('.' + value).hide('3000');
            $('.course-col').filter('.' + value).show('3000');
        }

        $('.filter-btn').removeClass('active btn-primary').addClass('btn-outline-primary');
        $(this).removeClass('btn-outline-primary').addClass('active btn-primary');
    });

    // Admin Sidebar Toggle
    $('#sidebarCollapse').on('click', function () {
        $('.sidebar').toggleClass('active');
        if ($('.sidebar').width() > 0) {
            // Logic to handle main content margin if needed
        }
    });

    // Check Login State on Page Load
    function checkLoginState() {
        if (localStorage.getItem('isLoggedIn') === 'true') {
            $('.guest-nav').addClass('d-none');
            $('.user-nav').removeClass('d-none');
        } else {
            $('.guest-nav').removeClass('d-none');
            $('.user-nav').addClass('d-none');
        }
    }
    checkLoginState();

    // Logout Handler - Use delegate for dynamically added or existing elements
    $(document).on('click', '.logout-btn', function (e) {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    });

    // Form Submission Prevention (Demo)
    $('form').submit(function (e) {
        // Allow login/register redirects for demo purposes if specific IDs are present
        if (this.id === 'loginForm') {
            e.preventDefault();
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        } else if (this.id === 'registerForm') {
            e.preventDefault();
            window.location.href = 'login.html';
        } else if (this.id === 'contactForm') {
            e.preventDefault();
            alert('Message Sent Successfully!');
        }
    });

    // Animate on Scroll (Simple Fade In)
    $(window).scroll(function () {
        $('.fade-in').each(function () {
            var bottom_of_object = $(this).offset().top + $(this).outerHeight();
            var bottom_of_window = $(window).scrollTop() + $(window).height();

            if (bottom_of_window > bottom_of_object) {
                $(this).animate({ 'opacity': '1' }, 500);
            }
        });
    });
});
