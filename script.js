// Change navbar background on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-[#050505]/80');
    } else {
        nav.classList.remove('bg-[#050505]/80');
    }
});

// Section Highlight logic
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('text-purple-400');
                document.querySelector('nav ul li a[href*=' + id + ']').classList.add('text-purple-400');
            });
        }
    });
};