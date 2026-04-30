function renderMyAuctions() {
    const grid = document.getElementById("my-lots-grid");
    if (!grid) return;
    const lots = getMyLots();

    if (!lots.length) {
        grid.innerHTML = `<div class="empty-state">У вас пока нет лотов. Создайте первый аукцион через форму выше.</div>`;
        return;
    }

    grid.innerHTML = lots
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
                    <span>Ваш лот</span>
                </div>
                <div class="lot-card__actions">
                    <a class="btn" href="lot.html?id=${lot.id}">Открыть лот</a>
                </div>
            </article>
        `)
        .join("");
}

function setupCreateForm() {
    const form = document.getElementById("create-lot-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const title = document.getElementById("lot-title").value.trim();
        const description = document.getElementById("lot-description").value.trim();
        const category = document.getElementById("lot-category").value.trim();
        const priceValue = Number(document.getElementById("lot-price").value);
        const imageType = document.getElementById("lot-image-type").value;

        if (!title || !description || !category || !priceValue) return;

        createLot({
            title,
            description,
            category,
            price: priceValue,
            imageType
        });

        form.reset();
        renderMyAuctions();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupCreateForm();
    renderMyAuctions();
});
