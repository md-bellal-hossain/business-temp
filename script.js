document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.navbar > ul');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('is-active');
        navMenu.classList.toggle('nav-active');
    });
});