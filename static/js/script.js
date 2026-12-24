document.addEventListener("DOMContentLoaded", () => {
    // Control del modal de acceso
    const modal = document.getElementById("modalVerificacion");
    const btnAbrir = document.getElementById("btnAbrirModal");
    const btnCancelar = document.getElementById("btnCancelarModal");
    const emailInput = document.getElementById("email");

    function abrirModal() {
        if (!modal) return;
        modal.classList.add("active");
        if (emailInput) {
            emailInput.focus();
        }
    }

    function cerrarModal() {
        if (!modal) return;
        modal.classList.remove("active");
    }

    if (btnAbrir) {
        btnAbrir.addEventListener("click", abrirModal);
    }

    if (btnCancelar) {
        btnCancelar.addEventListener("click", cerrarModal);
    }

    if (modal) {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                cerrarModal();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && modal.classList.contains("active")) {
            cerrarModal();
        }
    });

    // Filtro rápido en la barra de búsqueda del inicio
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const sectionCards = document.querySelectorAll(".section-card");

    if (searchInput && sectionCards.length > 0) {
        searchInput.addEventListener("input", () => {
            const query = searchInput.value.trim().toLowerCase();

            sectionCards.forEach((card) => {
                const title = card.textContent.toLowerCase();
                const keywords = (card.dataset.keywords || "").toLowerCase();
                const matches = !query || title.includes(query) || keywords.includes(query);
                card.classList.toggle("is-hidden", !matches);
            });
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            searchInput.dispatchEvent(new Event("input"));
            const explorarSection = document.getElementById("explorar");
            if (explorarSection) {
                explorarSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }
});

// Filtro de categorías en la página Obras
    const filterTabs = document.querySelectorAll(".filter-tab");
    const obraBloques = document.querySelectorAll(".obra-bloque");
    const obraItems = document.querySelectorAll(".obra-item");

    if (filterTabs.length > 0) {
        filterTabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                const selected = tab.dataset.filter;

                filterTabs.forEach((btn) => btn.classList.remove("active"));
                tab.classList.add("active");

                obraBloques.forEach((bloque) => {
                    const cats = (bloque.dataset.category || "").split(" ");
                    const showBloque = selected === "all" || cats.includes(selected);
                    bloque.classList.toggle("is-filtered-out", !showBloque);
                });

                obraItems.forEach((item) => {
                    const cats = (item.dataset.category || "").split(" ");
                    const showItem =
                        selected === "all" ||
                        selected === "narrativas pictoricas" ||
                        cats.includes(selected) ||
                        selected === "investigacion";
                    item.classList.toggle("is-filtered-out", !showItem);
                });
            });
        });
    }