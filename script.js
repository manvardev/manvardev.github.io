// Say hello
function sayHello() {
    alert("Welcome to my website! 😊");
}

// Dark mode
const toggleBtn = document.getElementById("darkToggle");
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            toggleBtn.textContent = "☀️";
        } else {
            toggleBtn.textContent = "🌙";
        }
    });
}

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("show");
    });
}

// ✅ Scroll to top (FIXED)
window.addEventListener("DOMContentLoaded", () => {
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
// Skills animation
window.addEventListener("DOMContentLoaded", () => {
    const skills = document.querySelectorAll(".skill-fill");

    skills.forEach(skill => {
        const percent = skill.getAttribute("data-skill");
        skill.style.width = percent + "%";
    });
});
// Scroll reveal animation
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    reveals.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;

        if (sectionTop < triggerPoint) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run once on load
// Animate skill bars when visible
const skillBars = document.querySelectorAll(".progress-bar");

function animateSkills() {
    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;

        if (barTop < triggerPoint) {
            const value = bar.getAttribute("data-progress");
            bar.style.width = value + "%";
        }
    });
}

window.addEventListener("scroll", animateSkills);
animateSkills(); // run once on load
// Premium skill animation
const skillBoxes = document.querySelectorAll(".skill-box");
let skillsPlayed = false;

window.addEventListener("scroll", () => {
    const triggerPoint = window.innerHeight - 100;

    if (!skillsPlayed) {
        skillBoxes.forEach(box => {
            const boxTop = box.getBoundingClientRect().top;

            if (boxTop < triggerPoint) {
                box.classList.add("show");

                const bar = box.querySelector(".progress-fill");
                const percentText = box.querySelector(".percent");
                const target = parseInt(bar.dataset.skill);

                let count = 0;
                const counter = setInterval(() => {
                    if (count >= target) {
                        clearInterval(counter);
                    } else {
                        count++;
                        percentText.textContent = count + "%";
                        bar.style.width = target + "%";
                    }
                }, 15);
            }
        });
        skillsPlayed = true;
    }
});
// ===== 3D HOVER + SKILL ANIMATION =====
const cards = document.querySelectorAll(".skill-card");

cards.forEach(card => {
    const fill = card.querySelector(".fill");
    const percent = card.dataset.skill;

    // Fill bar once
    fill.style.width = percent + "%";

    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 20;
        const rotateX = ((y / rect.height) - 0.5) * -20;

        card.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;
    });
});

});

        `;
    });
});
// ===== MAGNETIC HOVER EFFECT =====
cards.forEach(card => {
    const strength = 30;

    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        card.style.transform += `
            translate(${x / strength}px, ${y / strength}px)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
            translate(0,0)
        `;
    });
});
