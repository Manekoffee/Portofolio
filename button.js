const menuButtons = document.querySelectorAll('.menu-btn');
const sections = document.querySelectorAll('.section');

menuButtons.forEach(button => {
    button.addEventListener('click', () => {
        menuButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        sections.forEach(section => {
            section.classList.remove('active');
        });

        button.classList.add('active');

        const sectionId = button.textContent.trim().toLowerCase().replace(' ', '-');
        document.getElementById(sectionId).classList.add('active');
    });
});

menuButtons[0].classList.add('active');