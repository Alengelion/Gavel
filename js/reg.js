document.addEventListener('DOMContentLoaded', () => {
    
    const personRadio = document.getElementById('type-person');
    const companyRadio = document.getElementById('type-company');
    const personFields = document.querySelector('.person-fields');
    const companyFields = document.querySelector('.company-fields');
    const mediaBlock = document.getElementById('media-block');
    const fileInput = document.getElementById('logo-upload');
    const fileNameSpan = document.querySelector('.file-name');
    const form = document.getElementById('reg-form');

    // 👁 ЛОГИКА ГЛАЗА
    const eyeToggle = document.getElementById('eye-toggle');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eye-icon');

    if (eyeToggle && passwordInput && eyeIcon) {
        eyeToggle.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            
            if (isPassword) {
                eyeIcon.src = 'images/icons/eye-open.png'; // Показываем открытый глаз
            } else {
                eyeIcon.src = 'images/icons/eye-closed.png'; // Показываем закрытый глаз
            }
        });
    }

    // 🔀 ПЕРЕКЛЮЧЕНИЕ ТАБОВ
    function toggleFields() {
        if (personRadio.checked) {
            personFields.classList.add('active-fields');
            companyFields.classList.remove('active-fields');
            mediaBlock.style.display = 'block';
        } else {
            personFields.classList.remove('active-fields');
            companyFields.classList.add('active-fields');
            mediaBlock.style.display = 'none';
        }
    }

    personRadio.addEventListener('change', toggleFields);
    companyRadio.addEventListener('change', toggleFields);

    // 📂 ЗАГРУЗКА ФАЙЛА
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            fileNameSpan.textContent = e.target.files.length > 0 ? e.target.files[0].name : 'Файл не выбран';
            fileNameSpan.style.color = e.target.files.length > 0 ? '#ffffff' : '';
        });
    }

    // ✅ ВАЛИДАЦИЯ
    const inputs = document.querySelectorAll('input[data-validate]');
    
    inputs.forEach(input => {
        input.addEventListener('input', () => validateField(input));
        input.addEventListener('blur', () => validateField(input));
    });

    function validateField(input) {
        const type = input.dataset.validate;
        const value = input.value.trim();
        let isValid = true;

        if (value === '' && !input.hasAttribute('required')) {
            input.classList.remove('invalid');
            return true;
        }

        switch (type) {
            case 'nickname':
                // Буквы, цифры, нижнее подчеркивание, мин. 3 символа
                isValid = /^[a-zA-Zа-яА-ЯёЁ0-9_]{3,}$/.test(value);
                break;
            
            case 'name':
                // Только буквы (кириллица/латиница), пробелы, дефисы
                isValid = /^[a-zA-Zа-яА-ЯёЁ\s\-]+$/.test(value);
                break;
            
            case 'phone':
                isValid = /^[\d\+\-\(\)\s]{6,}$/.test(value);
                break;
            
            case 'digits':
                isValid = /^\d+$/.test(value);
                break;
        }

        input.classList.toggle('invalid', !isValid);
        return isValid;
    }

    // 🚀 ОТПРАВКА
// ... (код валидации остается в начале файла) ...

// 🚀 ОБРАБОТКА ОТПРАВКИ ФОРМЫ (Заглушка -> Реальность)
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 1. Проверка валидности
        let allValid = true;
        const inputs = document.querySelectorAll('input[data-validate], input[required]');
        inputs.forEach(input => {
            // Простая проверка на пустоту для обязательных
            if (input.hasAttribute('required') && !input.value.trim()) {
                input.classList.add('invalid');
                allValid = false;
            }
            // Запуск логики валидации по типу
            if (input.dataset.validate && !validateField(input)) {
                allValid = false;
            }
        });

        if (allValid) {
            // 2. Сбор данных
            const type = document.getElementById('type-person').checked ? 'person' : 'company';
            
            const userData = {
                type: type,
                email: document.getElementById('email').value,
                // Для Физлица
                nickname: document.getElementById('nickname')?.value || 'User',
                firstName: document.getElementById('firstname')?.value || '',
                lastName: document.getElementById('lastname')?.value || '',
                city: 'Москва', // Заглушка, потом можно добавить поле
                isMedia: document.getElementById('media-check')?.checked || false,
                // Для Компании
                companyName: document.querySelector('.company-fields input')?.value || 'Компания',
                inn: document.getElementById('inn')?.value || ''
            };

            // 3. Сохранение в LocalStorage (Имитация Базы Данных)
            localStorage.setItem('gavel_user', JSON.stringify(userData));
            sessionStorage.setItem('gavel_session_active', '1');

            // 4. Переход на профиль
            window.location.href = 'profile.html';
        } else {
            // Скролл к первой ошибке
            const firstError = document.querySelector('.invalid');
            if(firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}
});