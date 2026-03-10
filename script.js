document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    function toggleMenu() {
        menuBtn.classList.toggle('open');
        // Toggle the push-down effect
        mobileMenu.classList.toggle('menu-open-active');
    }

    menuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleMenu();
    });

    // Close menu when clicking a link
    const links = mobileMenu.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            mobileMenu.classList.remove('menu-open-active');
        });
    });
});
// Add this to your existing script.js
const currentPath = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll('.lg\\:flex a, .menu-link');

navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
        link.classList.add('text-white');
        link.classList.remove('text-gray-400');
    }
});

const boxes = document.querySelectorAll('.feature-box');
const displayImg = document.getElementById('feature-display');

boxes.forEach(box => {
    box.addEventListener('click', () => {
        // Remove active class from all
        boxes.forEach(b => {
            b.classList.remove('active', 'bg-gray-900/50', 'border-gray-800');
            b.classList.add('bg-transparent', 'border-gray-900');
        });

        // Add active class to clicked
        box.classList.add('active', 'bg-gray-900/50', 'border-gray-800');
        box.classList.remove('bg-transparent', 'border-gray-900');

        // Swap Image with a quick fade
        const newSrc = box.getAttribute('data-img');
        displayImg.style.opacity = '0';
        setTimeout(() => {
            displayImg.src = newSrc;
            displayImg.style.opacity = '1';
        }, 200);
    });
});