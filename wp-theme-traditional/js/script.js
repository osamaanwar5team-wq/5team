// Initialize Lucide Icons
lucide.createIcons();

// Setup Navbar Scroll Effect
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            navbar.classList.add("bg-background/80", "backdrop-blur-md", "border-b", "border-white/5", "py-4");
            navbar.classList.remove("bg-transparent", "py-6");
        } else {
            navbar.classList.remove("bg-background/80", "backdrop-blur-md", "border-b", "border-white/5", "py-4");
            navbar.classList.add("bg-transparent", "py-6");
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    mobileBtn.addEventListener("click", () => {
        if (mobileMenu.classList.contains("hidden")) {
            mobileMenu.classList.remove("hidden");
            mobileMenu.classList.add("flex");
            mobileBtn.innerHTML = '<i data-lucide="x"></i>';
        } else {
            mobileMenu.classList.add("hidden");
            mobileMenu.classList.remove("flex");
            mobileBtn.innerHTML = '<i data-lucide="menu"></i>';
        }
        lucide.createIcons();
    });
});
