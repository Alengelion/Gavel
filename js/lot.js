function getLotIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

function getBidsStore() {
    try {
        return JSON.parse(localStorage.getItem("gavel_lot_bids")) || {};
    } catch (error) {
        return {};
    }
}

function saveBidsStore(store) {
    localStorage.setItem("gavel_lot_bids", JSON.stringify(store));
}

function getLotBids(lotId) {
    const store = getBidsStore();
    return Array.isArray(store[lotId]) ? store[lotId] : [];
}

function addLotBid(lotId, amount) {
    const store = getBidsStore();
    const bids = Array.isArray(store[lotId]) ? store[lotId] : [];
    bids.unshift({
        amount,
        createdAt: new Date().toISOString(),
        user: "Вы"
    });
    store[lotId] = bids.slice(0, 15);
    saveBidsStore(store);
}

function formatBidTime(iso) {
    const date = new Date(iso);
    return date.toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function renderLotDetails() {
    const container = document.getElementById("lot-details");
    if (!container) return;

    const lotId = getLotIdFromUrl();
    const lot = getLots().find((item) => item.id === lotId);

    if (!lot) {
        container.innerHTML = `<div class="empty-state">Лот не найден. Вернитесь в <a class="inline-link" href="feed.html">ленту</a>.</div>`;
        return;
    }

    const isFavorite = getFavorites().includes(lot.id);
    const bids = getLotBids(lot.id);
    const currentBid = bids.length ? bids[0].amount : lot.price;
    const minNextBid = currentBid + Math.max(100, Math.round(currentBid * 0.02));
    const initialVisual = lot.imageType === "3D" ? "3d" : "photo";

    container.innerHTML = `
        <article class="feature-card">
            <h3>${lot.title}</h3>
            <p>${lot.description}</p>
            <p><strong>Категория:</strong> ${lot.category}</p>
            <p><strong>Тип обложки:</strong> ${lot.imageType}</p>
            <p><strong>Текущая ставка:</strong> ${formatPrice(currentBid)}</p>
            <p><strong>Мин. следующая ставка:</strong> ${formatPrice(minNextBid)}</p>
            <p><strong>Продавец:</strong> ${lot.owner === "me" ? "Вы" : "Пользователь ленты"}</p>
            <div class="lot-card__actions">
                <button id="toggle-favorite-btn" class="btn btn--ghost ${isFavorite ? "active" : ""}">
                    ${isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
                </button>
                <a class="btn btn--primary" href="feed.html">Вернуться в ленту</a>
            </div>
        </article>
        <article class="feature-card">
            <h3>Визуализация товара</h3>
            <div class="visual-switch">
                <button class="btn visual-tab ${initialVisual === "photo" ? "active" : ""}" data-visual="photo">Фото</button>
                <button class="btn visual-tab ${initialVisual === "3d" ? "active" : ""}" data-visual="3d">3D модель</button>
            </div>
            <div id="visual-photo" class="visual-panel ${initialVisual === "photo" ? "active" : ""}">
                <p>Режим фото: галерея до 6 изображений (в макете показан демо-блок).</p>
                <div class="visual-mock">PHOTO PREVIEW</div>
            </div>
            <div id="visual-3d" class="visual-panel ${initialVisual === "3d" ? "active" : ""}">
                <p>Режим 3D: интерактивный просмотр модели товара.</p>
                <div class="visual-mock">3D PREVIEW</div>
            </div>
        </article>
        <article class="feature-card">
            <h3>Ставки</h3>
            <form id="bid-form" class="bid-form">
                <label class="field">
                    <span>Ваша ставка (руб.)</span>
                    <input id="bid-amount" type="number" min="${minNextBid}" value="${minNextBid}" required>
                </label>
                <button type="submit" class="btn btn--primary">Сделать ставку</button>
            </form>
            <div id="bid-feedback" class="bid-feedback"></div>
            <div class="bids-history">
                <h4>История ставок</h4>
                ${
                    bids.length
                        ? bids.map((bid) => `
                            <div class="bid-row">
                                <span>${bid.user}</span>
                                <strong>${formatPrice(bid.amount)}</strong>
                                <span>${formatBidTime(bid.createdAt)}</span>
                            </div>
                        `).join("")
                        : `<div class="empty-state">Пока нет ставок. Станьте первым участником.</div>`
                }
            </div>
        </article>
    `;

    const button = document.getElementById("toggle-favorite-btn");
    if (button) {
        button.addEventListener("click", () => {
            toggleFavorite(lot.id);
            renderLotDetails();
        });
    }

    const visualTabs = container.querySelectorAll(".visual-tab");
    visualTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const mode = tab.getAttribute("data-visual");
            container.querySelectorAll(".visual-tab").forEach((item) => item.classList.remove("active"));
            tab.classList.add("active");
            document.getElementById("visual-photo").classList.toggle("active", mode === "photo");
            document.getElementById("visual-3d").classList.toggle("active", mode === "3d");
        });
    });

    const bidForm = document.getElementById("bid-form");
    if (bidForm) {
        bidForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const input = document.getElementById("bid-amount");
            const feedback = document.getElementById("bid-feedback");
            const bidValue = Number(input.value);

            if (!bidValue || bidValue < minNextBid) {
                feedback.textContent = `Ставка должна быть не меньше ${formatPrice(minNextBid)}.`;
                feedback.classList.add("error");
                return;
            }

            addLotBid(lot.id, bidValue);
            feedback.textContent = "Ставка принята.";
            feedback.classList.remove("error");
            renderLotDetails();
        });
    }
}

document.addEventListener("DOMContentLoaded", renderLotDetails);
