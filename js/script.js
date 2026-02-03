document.addEventListener("DOMContentLoaded", function () {
    console.log("Website portfolio da load xong");
    

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            console.log("Clicked on:", this.textContent);
        });
    });

    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s both`;
    });
    
    console.log("Trang web da san sang!");
});

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
