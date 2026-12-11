async function loadComponent(containerId, componentPath, componentName) {
    const container = document.getElementById(containerId);

    if (!container) {
        console.error(`Cannot load the ${componentName}: #${containerId} was not found.`);
        return false;
    }

    try {
        const response = await fetch(componentPath);

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}.`);
        }

        container.innerHTML = await response.text();
        return true;
    } catch (error) {
        console.error(`Failed to load the ${componentName} from ${componentPath}.`, error);
        container.setAttribute("role", "alert");
        container.textContent = `The site ${componentName} could not be loaded. Please refresh the page.`;
        return false;
    }
}

function setActiveNavigation() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".header__link").forEach((link) => {
        const linkPage = new URL(link.getAttribute("href"), document.baseURI).pathname.split("/").pop() || "index.html";
        const isCurrentPage = linkPage === currentPage;

        link.classList.toggle("header__link--active", isCurrentPage);

        if (isCurrentPage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function initializeMobileNavigation() {
    const menuToggle = document.querySelector(".header__toggle");
    const navigation = document.querySelector(".header__nav");

    if (!menuToggle || !navigation) {
        console.error("The mobile navigation could not be initialized because its controls were not found.");
        return;
    }

    const closeNavigation = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navigation.classList.remove("header__nav--open");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        navigation.classList.toggle("header__nav--open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
        if (event.target.closest(".header__link")) {
            closeNavigation();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });
}

async function loadSiteComponents() {
    const [headerLoaded] = await Promise.all([
        loadComponent("header-container", "components/header.html", "header"),
        loadComponent("footer-container", "components/footer.html", "footer"),
    ]);

    if (headerLoaded) {
        setActiveNavigation();
        initializeMobileNavigation();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadSiteComponents, { once: true });
} else {
    loadSiteComponents();
}
