function renderFavorites() {
    const container = document.getElementById("favorites-grid");
    if (!container) return;

    const allLots = getLots();
    const favorites = getFavorites();
    const favoriteLots = allLots.filter((lot) => favorites.includes(lot.id));

    if (!favoriteLots.length) {
        container.innerHTML = `<div class="empty-state">Пока пусто. Добавьте лоты из "Ленты" в избранное.</div>`;
        return;
    }

    container.innerHTML = favoriteLots
        .map((lot) => `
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
                    <button class="btn btn--ghost active" data-like-id="${lot.id}">Убрать из избранного</button>
                </div>
            </article>
        `)
        .join("");

    container.querySelectorAll("[data-like-id]").forEach((button) => {
        button.addEventListener("click", () => {
            const lotId = button.getAttribute("data-like-id");
            toggleFavorite(lotId);
            renderFavorites();
        });
    });
}

document.addEventListener("DOMContentLoaded", renderFavorites);
