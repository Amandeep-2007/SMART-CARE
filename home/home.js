// Zoom cards only on devices with a mouse, so they don't get stuck on touch screens
if (window.matchMedia('(hover: hover) and (min-width: 769px)').matches) {
    document.querySelectorAll(".one").forEach((box) => {
        box.style.transition = "transform 0.2s ease";
        box.addEventListener('mouseenter', () => {
            box.style.transform = 'scale(1.1)';
        });
        box.addEventListener('mouseleave', () => {
            box.style.transform = 'scale(1)';
        });
    });
}
