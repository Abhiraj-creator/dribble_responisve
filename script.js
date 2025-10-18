// 1. Select the menu icon
let menuIcon = document.querySelector('main #view1 nav .nav-left i');

// 2. Select the actual mobile menu content
let mobileMenu = document.querySelector('main #view1 nav .nav-mobile');

// Add the click listener
menuIcon.addEventListener('click', function() {
    // Toggle the simple class name 'active' on the mobileMenu element
    mobileMenu.classList.toggle('active');
    
    // Optional: Toggle a class on the icon itself to change its appearance/state
    menuIcon.classList.toggle('ri-close-line'); // Changes icon to 'X'
    menuIcon.classList.toggle('ri-menu-2-line'); // Changes icon back to 'Menu'
});

gsap.from('.nav-mobile h4',{
    y:-100,
    duration:1,
    stagger:.3,
    opacity:0
})