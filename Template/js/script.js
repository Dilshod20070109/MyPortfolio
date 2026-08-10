const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");


// Mobile menu ochish/yopish
menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    menuBtn.classList.toggle("active");

});


// Link bosilganda mobile menu yopiladi
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        menuBtn.classList.remove("active");

    });

});


// Hozirgi sahifani active qilish
const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach(link => {

    const linkPage =
        link.getAttribute("href");

    if (linkPage === currentPage) {

        navLinks.forEach(item =>
            item.classList.remove("active")
        );

        link.classList.add("active");
    }

});

// =========================
// PROJECT FILTER
// =========================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectItems =
    document.querySelectorAll(".project-item");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active button
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        const filter =
            button.dataset.filter;


        // Projects
        projectItems.forEach(project => {

            const categories =
                project.dataset.category;


            if (
                filter === "all" ||
                categories.includes(filter)
            ) {

                project.classList.remove("hidden");

            } else {

                project.classList.add("hidden");

            }

        });

    });

});

// =========================
// BLOG FILTER
// =========================

const blogFilterButtons =
    document.querySelectorAll(".blog-filter-btn");

const blogItems =
    document.querySelectorAll(".blog-item");


blogFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active button
        blogFilterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        const filter =
            button.dataset.filter;


        // Filter articles
        blogItems.forEach(article => {

            const category =
                article.dataset.category;


            if (
                filter === "all" ||
                category === filter
            ) {

                article.classList.remove("hidden");

            } else {

                article.classList.add("hidden");

            }

        });

    });

});

