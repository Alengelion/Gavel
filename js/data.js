const STORAGE_KEYS = {
    lots: "gavel_lots",
    favorites: "gavel_favorites"
};

const defaultLots = [
    {
        id: "lot-1",
        title: "Старинные карманные часы",
        description: "Швейцарский механизм, начало XX века.",
        price: 125000,
        category: "Антиквариат",
        imageType: "Фото",
        owner: "community"
    },
    {
        id: "lot-2",
        title: "Винтажный винил Pink Floyd",
        description: "Оригинальное издание с коллекционным конвертом.",
        price: 48000,
        category: "Музыка",
        imageType: "Фото",
        owner: "community"
    },
    {
        id: "lot-3",
        title: "3D-модель арт-статуэтки",
        description: "Авторская работа с цифровым сертификатом.",
        price: 77000,
        category: "Digital Art",
        imageType: "3D",
        owner: "community"
    }
];

function readJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        return fallback;
    }
}

function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function ensureLots() {
    const existing = readJson(STORAGE_KEYS.lots, []);
    if (!existing.length) {
        writeJson(STORAGE_KEYS.lots, defaultLots);
        return defaultLots;
    }
    return existing;
}

function getLots() {
    return readJson(STORAGE_KEYS.lots, ensureLots());
}

function saveLots(lots) {
    writeJson(STORAGE_KEYS.lots, lots);
}

function getFavorites() {
    return readJson(STORAGE_KEYS.favorites, []);
}

function saveFavorites(ids) {
    writeJson(STORAGE_KEYS.favorites, ids);
}

function toggleFavorite(id) {
    const favorites = getFavorites();
    const exists = favorites.includes(id);
    const next = exists ? favorites.filter((item) => item !== id) : [...favorites, id];
    saveFavorites(next);
    return !exists;
}

function createLot(payload) {
    const lots = getLots();
    const lot = {
        id: `lot-${Date.now()}`,
        owner: "me",
        ...payload
    };
    lots.unshift(lot);
    saveLots(lots);
    return lot;
}

function formatPrice(value) {
    return new Intl.NumberFormat("ru-RU").format(value) + " руб.";
}

function getMyLots() {
    return getLots().filter((lot) => lot.owner === "me");
}
