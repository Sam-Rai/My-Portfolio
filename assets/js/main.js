const menuToggle = document.querySelector(".header__toggle");
const navigation = document.querySelector(".header__nav");

if (menuToggle && navigation) {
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




