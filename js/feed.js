function renderLotCard(lot) {
    const favorites = getFavorites();
    const isFavorite = favorites.includes(lot.id);

    return `
        <article class="lot-card">
            <h3><a class="lot-link" href="lot.html?id=${lot.id}">${lot.title}</a></h3>
            <p>${lot.description}</p>
            <div class="lot-card__meta">
                <span>${lot.category}</span>
                <span>${lot.imageType}</span>
            </div>
            <div class="lot-card__meta">
                <strong>${formatPrice(lot.price)}</strong>
                <span>${lot.owner === "me" ? "Ваш лот" : "Лента"}</span>
            </div>
            <div class="lot-card__actions">
                <a class="btn" href="lot.html?id=${lot.id}">Открыть лот</a>
                <button class="btn btn--ghost ${isFavorite ? "active" : ""}" data-like-id="${lot.id}">
                    ${isFavorite ? "Убрать из избранного" : "В избранное"}
                </button>
            </div>
        </article>
    `;
}

function renderFeed() {
    const container = document.getElementById("lots-grid");
    if (!container) return;
    const lots = getLots();
    container.innerHTML = lots.map(renderLotCard).join("");

    container.querySelectorAll("[data-like-id]").forEach((button) => {
        button.addEventListener("click", () => {
            const lotId = button.getAttribute("data-like-id");
            toggleFavorite(lotId);
            renderFeed();
        });
    });
}

document.addEventListener("DOMContentLoaded", renderFeed);
