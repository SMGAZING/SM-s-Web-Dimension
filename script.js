// script.js

document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.createElement('div');
    navToggle.classList.add('nav-toggle');
    navToggle.innerHTML = '<div class="bar"></div><div class="bar"></div><div class="bar"></div>';
    document.querySelector('header nav').prepend(navToggle);

    const navUl = document.querySelector('nav ul');

    navToggle.addEventListener('click', () => {
        navUl.classList.toggle('nav-active');
        navToggle.classList.toggle('toggle');
    });

    // Close nav when a link is clicked (for single-page navigation or after navigating)
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            if (navUl.classList.contains('nav-active')) {
                navUl.classList.remove('nav-active');
                navToggle.classList.remove('toggle');
            }
        });
    });
});