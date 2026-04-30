document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Получаем данные пользователя
    const userData = JSON.parse(localStorage.getItem('gavel_user'));
    
    // Если данных нет, редирект на регистрацию
    if (!userData) {
        window.location.href = 'registration.html';
        return;
    }

    // 2. Элементы DOM
    const elName = document.getElementById('profile-name');
    const elHeaderName = document.getElementById('header-username');
    const elAvatar = document.getElementById('profile-avatar');
    const elMediaBadge = document.getElementById('media-badge');
    const elStats = document.getElementById('stats-grid');
    const elCompanySection = document.getElementById('company-extra');

    // 3. ЛОГИКА ОТРИСОВКИ (СВИТЧ ТИПОВ)
    if (userData.type === 'company') {
        renderCompanyProfile(userData);
    } else {
        renderPersonProfile(userData);
    }

    // 4. ФУНКЦИЯ: Профиль Физлица
    function renderPersonProfile(data) {
        elName.textContent = data.nickname;
        elHeaderName.textContent = data.firstName || data.nickname;
        elAvatar.textContent = data.nickname.charAt(0).toUpperCase();
        
        // Медийная личность
        if (data.isMedia) {
            elMediaBadge.style.display = 'flex';
        }

        // Статистика для физлица
        elStats.innerHTML = `
            <div class="stat-card"><span class="stat-val">12</span><span class="stat-label">Продано лотов</span></div>
            <div class="stat-card"><span class="stat-val">45</span><span class="stat-label">Куплено лотов</span></div>
            <div class="stat-card"><span class="stat-val">₽ 150к</span><span class="stat-label">Оборот ставок</span></div>
            <div class="stat-card"><span class="stat-val">4.9</span><span class="stat-label">Рейтинг ⭐</span></div>
        `;
        
        // Генерируем аукционы
        renderAuctions([
            { title: 'Винтажный ноутбук IBM', price: '12 500 ₽', bids: 4 },
            { title: 'Набор отверток 90-х', price: '800 ₽', bids: 12 },
            { title: 'Пленочный фотоаппарат', price: '4 200 ₽', bids: 7 }
        ]);
    }

    // 5. ФУНКЦИЯ: Профиль Компании
    function renderCompanyProfile(data) {
        elName.textContent = data.companyName;
        elHeaderName.textContent = data.companyName;
        elAvatar.textContent = '🏢';
        
        // Показать блок реквизитов
        elCompanySection.style.display = 'grid';
        document.getElementById('comp-inn').textContent = data.inn || 'Не указан';

        // Статистика для компании
        elStats.innerHTML = `
            <div class="stat-card"><span class="stat-val">50</span><span class="stat-label">Активных лотов</span></div>
            <div class="stat-card"><span class="stat-val">₽ 2.5М</span><span class="stat-label">Объем продаж</span></div>
            <div class="stat-card"><span class="stat-val">15к ₽</span><span class="stat-label">Ср. цена лота</span></div>
            <div class="stat-card"><span class="stat-val">320</span><span class="stat-label">Постоянных клиентов</span></div>
        `;

        // Генерируем много лотов
        const lots = Array.from({ length: 8 }, (_, i) => ({
            title: `Оптовая партия ${i + 1}`, 
            price: `${(i + 1) * 10000} ₽`, 
            bids: i * 5 
        }));
        renderAuctions(lots);
    }

    // 6. РЕНДЕР СЕТКИ АУКЦИОНОВ
    function renderAuctions(lots) {
        const grid = document.getElementById('auctions-grid');
        grid.innerHTML = lots.map(lot => `
            <div class="auction-card">
                <div class="auction-img">📷</div>
                <div class="auction-info">
                    <span class="auction-title">${lot.title}</span>
                    <div class="auction-price">${lot.price}</div>
                    <div class="auction-meta">${lot.bids} ставок</div>
                </div>
            </div>
        `).join('');
    }

    // 7. ЛОГИКА ВКЛАДОК
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            const tabId = tab.dataset.tab;
            
            if (tabId === 'auctions') document.getElementById('tab-auctions').classList.add('active');
            if (tabId === 'completed') document.getElementById('tab-auctions').classList.add('active');
            if (tabId === 'reviews') document.getElementById('tab-reviews').classList.add('active');
        });
    });

    // Заглушка для отзывов
    document.getElementById('reviews-list').innerHTML = `
        <div class="review-item">
            <div class="review-avatar"></div>
            <div class="review-text">
                <div class="review-stars">⭐⭐⭐⭐⭐</div>
                <h4>Алексей К.</h4>
                <p>Все отлично, товар пришел быстро. Рекомендую!</p>
            </div>
        </div>
    `;
});