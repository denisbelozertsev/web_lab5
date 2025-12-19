document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const fetchDataBtn = document.getElementById('fetchData');
    const gallery = document.getElementById('gallery');
    const placeholder = document.getElementById('placeholder');
    const loading = document.getElementById('loading');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const modelCount = document.getElementById('modelCount');
    const avgPrice = document.getElementById('avgPrice');
    const favoriteCount = document.getElementById('favoriteCount');
    const carModal = document.getElementById('carModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    const modalEngine = document.getElementById('modalEngine');
    const modalPower = document.getElementById('modalPower');
    const modalFuel = document.getElementById('modalFuel');
    const modalTransmission = document.getElementById('modalTransmission');
    const closeModal = document.querySelector('.close');
    const addToFavoritesBtn = document.getElementById('addToFavorites');
    
    // Данные приложения
    let carsData = [];
    let favorites = JSON.parse(localStorage.getItem('ladaFavorites')) || [];
    let currentModalItem = null;
    
    // Инициализация
    updateStats();
    createParticles();
    
    // Обработчики событий
    fetchDataBtn.addEventListener('click', fetchLadaData);
    searchInput.addEventListener('input', filterGallery);
    categoryFilter.addEventListener('change', filterGallery);
    priceFilter.addEventListener('change', filterGallery);
    closeModal.addEventListener('click', () => closeCarModal());
    addToFavoritesBtn.addEventListener('click', toggleFavorite);
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', (e) => {
        if (e.target === carModal) {
            closeCarModal();
        }
    });
    
    // Функция получения данных (симуляция парсинга с сайта АвтоВАЗ)
    async function fetchLadaData() {
        try {
            showLoading(true);
            
            // В реальном проекте здесь был бы парсинг с сайта lada.ru
            // Используем демо-данные, основанные на реальной информации
            
            // Симуляция задержки запроса
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Демо-данные модельного ряда АвтоВАЗ
            carsData = [
                {
                    id: 1,
                    model: "Lada Vesta",
                    category: "sedan",
                    price: "1,250,000 ₽",
                    priceValue: 1250000,
                    description: "Современный седан с передовыми технологиями и стильным дизайном. Оснащен мультимедийной системой с 8-дюймовым экраном и широким набором опций.",
                    engine: "1.6 л, 106 л.с.",
                    power: "106 л.с.",
                    fuel: "7.2 л/100 км",
                    transmission: "Механическая/Автоматическая",
                    image: "https://avatars.mds.yandex.net/get-autoru-vos/1923447/76cd8155482a9fe4a884ad40b9730052/1200x900",
                    year: "2023"
                },
                {
                    id: 2,
                    model: "Lada Granta",
                    category: "sedan",
                    price: "750,000 ₽",
                    priceValue: 750000,
                    description: "Доступный и надежный автомобиль для города и трассы. Лидер продаж в России благодаря оптимальному сочетанию цены и качества.",
                    engine: "1.6 л, 90 л.с.",
                    power: "90 л.с.",
                    fuel: "6.8 л/100 км",
                    transmission: "Механическая",
                    image: "https://avatars.mds.yandex.net/get-autoru-vos/11396122/5c41e5065f36b630c502569b4125b384/1200x900",
                    year: "2023"
                },
                {
                    id: 3,
                    model: "Lada Niva Travel",
                    category: "suv",
                    price: "1,450,000 ₽",
                    priceValue: 1450000,
                    description: "Легендарный внедорожник с современным оснащением. Постоянный полный привод, блокировка межосевого дифференциала, клиренс 220 мм.",
                    engine: "1.7 л, 83 л.с.",
                    power: "83 л.с.",
                    fuel: "10.2 л/100 км",
                    transmission: "Механическая",
                    image: "https://avatars.mds.yandex.net/i?id=3fe8f2ca189342c70f1a00ca89383769_l-10730710-images-thumbs&n=13",
                    year: "2023"
                },
                {
                    id: 4,
                    model: "Lada XRAY Cross",
                    category: "suv",
                    price: "1,350,000 ₽",
                    priceValue: 1350000,
                    description: "Компактный кроссовер в стиле SUV с выразительным дизайном. Повышенный клиренс, защита кузова, стильные акценты.",
                    engine: "1.6 л, 106 л.с.",
                    power: "106 л.с.",
                    fuel: "7.5 л/100 км",
                    transmission: "Механическая/Автоматическая",
                    image: "https://s9.auto.drom.ru/photo/v2/d3BfUBEFRaA0i1FV7QifmSnaY5JbRlnfbERySQx5Ahw3Th_CoZ56OKTs6LQ3fzycicOIe1hpyhyeV68u/gen544wb.jpg",
                    year: "2023"
                },
                {
                    id: 5,
                    model: "Lada Largus",
                    category: "universal",
                    price: "1,100,000 ₽",
                    priceValue: 1100000,
                    description: "Универсальный автомобиль для семьи и бизнеса. Вместительный салон и багажник, несколько вариантов компоновки салона.",
                    engine: "1.6 л, 90 л.с.",
                    power: "90 л.с.",
                    fuel: "8.0 л/100 км",
                    transmission: "Механическая",
                    image: "https://avatars.mds.yandex.net/get-autoru-vos/5494481/b536fc3c3d3133660fd5a4e302955956/1200x900",
                    year: "2023"
                },
                {
                    id: 6,
                    model: "Lada Vesta SW",
                    category: "universal",
                    price: "1,300,000 ₽",
                    priceValue: 1300000,
                    description: "Универсал на базе Vesta с увеличенным багажником. Сохраняет все преимущества седана, но предлагает больше пространства.",
                    engine: "1.6 л, 106 л.с.",
                    power: "106 л.с.",
                    fuel: "7.4 л/100 км",
                    transmission: "Механическая/Автоматическая",
                    image: "https://avatars.mds.yandex.net/get-autoru-vos/2196823/573b0b75909f64753547ca5c8e5ae163/1200x900",
                    year: "2023"
                },
                {
                    id: 7,
                    model: "Lada Granta хэтчбек",
                    category: "hatchback",
                    price: "800,000 ₽",
                    priceValue: 800000,
                    description: "Хэтчбек-версия популярной Granta. Более компактный и маневренный для городских условий.",
                    engine: "1.6 л, 90 л.с.",
                    power: "90 л.с.",
                    fuel: "6.9 л/100 км",
                    transmission: "Механическая",
                    image: "https://avatars.mds.yandex.net/get-autoru-vos/5966122/15d9d7d9d6a33306c98634d5690c0126/1200x900",
                    year: "2023"
                },
                {
                    id: 8,
                    model: "Lada Vesta Sport",
                    category: "sedan",
                    price: "1,800,000 ₽",
                    priceValue: 1800000,
                    description: "Спортивная версия Vesta с улучшенной динамикой и эксклюзивным дизайном. Усиленная подвеска и доработанный двигатель.",
                    engine: "1.8 л, 145 л.с.",
                    power: "145 л.с.",
                    fuel: "8.5 л/100 км",
                    transmission: "Механическая",
                    image: "https://avatars.mds.yandex.net/get-autoru-vos/2160938/cee5e6f9870990242b46c2f9c18d1e91/1200x900",
                    year: "2023"
                }
            ];
            
            // Обрабатываем данные
            processCarsData(carsData);
            
            // Обновляем статистику
            updateStats();
            
            // Скрываем placeholder
            placeholder.style.display = 'none';
            
            // Показываем уведомление
            showNotification(`Загружено ${carsData.length} моделей автомобилей LADA!`);
            
        } catch (error) {
            console.error('Ошибка при получении данных:', error);
            showNotification('Ошибка загрузки данных. Проверьте подключение к интернету.');
        } finally {
            showLoading(false);
        }
    }
    
    // Функция обработки полученных данных
    function processCarsData(data) {
        gallery.innerHTML = '';
        
        data.forEach(car => {
            createCarCard(car);
        });
        
        // Добавляем анимацию появления карточек
        animateCards();
    }
    
    // Функция создания карточки автомобиля
    function createCarCard(car) {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.dataset.category = car.category;
        card.dataset.price = car.priceValue;
        card.dataset.model = car.model.toLowerCase();
        card.dataset.description = car.description.toLowerCase();
        
        // Проверяем, является ли автомобиль избранным
        const isFavorited = favorites.some(fav => fav.id === car.id);
        
        card.innerHTML = `
            <img src="${car.image}" 
                 alt="${car.model}" 
                 class="card-image"
                 onerror="this.src='https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
            <div class="card-content">
                <h3>${car.model}</h3>
                <p>${car.description.substring(0, 120)}...</p>
                <div class="card-footer">
                    <span class="price">${car.price}</span>
                    <button class="favorite-btn">
                        <i class="${isFavorited ? 'fas' : 'far'} fa-star"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Добавляем обработчик клика на карточку
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('favorite-btn') && !e.target.closest('.favorite-btn')) {
                openCarModal(car);
            }
        });
        
        // Обработчик для кнопки избранного
        const favoriteBtn = card.querySelector('.favorite-btn');
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavoriteCard(car, card, favoriteBtn);
        });
        
        // Добавляем класс избранного, если нужно
        if (isFavorited) {
            card.classList.add('favorited');
        }
        
        gallery.appendChild(card);
    }
    
    // Функция открытия модального окна с автомобилем
    function openCarModal(car) {
        currentModalItem = car;
        
        modalImage.src = car.image;
        modalTitle.textContent = car.model;
        modalDescription.textContent = car.description;
        modalPrice.textContent = car.price;
        modalEngine.textContent = car.engine;
        modalPower.textContent = car.power;
        modalFuel.textContent = car.fuel;
        modalTransmission.textContent = car.transmission;
        
        // Проверяем, является ли автомобиль избранным
        const isFavorited = favorites.some(fav => fav.id === car.id);
        updateFavoriteButton(isFavorited);
        
        carModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Функция закрытия модального окна
    function closeCarModal() {
        carModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentModalItem = null;
    }
    
    // Функция переключения избранного в модальном окне
    function toggleFavorite() {
        if (!currentModalItem) return;
        
        const index = favorites.findIndex(fav => fav.id === currentModalItem.id);
        
        if (index === -1) {
            favorites.push(currentModalItem);
            showNotification(`${currentModalItem.model} добавлен в избранное!`);
        } else {
            favorites.splice(index, 1);
            showNotification(`${currentModalItem.model} удален из избранного!`);
        }
        
        // Сохраняем в localStorage
        localStorage.setItem('ladaFavorites', JSON.stringify(favorites));
        
        // Обновляем кнопку
        updateFavoriteButton(index === -1);
        
        // Обновляем статистику
        updateStats();
        
        // Обновляем все карточки в галерее
        updateAllFavoriteButtons();
    }
    
    // Функция переключения избранного на карточке
    function toggleFavoriteCard(car, card, button) {
        const index = favorites.findIndex(fav => fav.id === car.id);
        
        if (index === -1) {
            favorites.push(car);
            button.innerHTML = '<i class="fas fa-star"></i>';
            card.classList.add('favorited');
            showNotification(`${car.model} добавлен в избранное!`);
        } else {
            favorites.splice(index, 1);
            button.innerHTML = '<i class="far fa-star"></i>';
            card.classList.remove('favorited');
            showNotification(`${car.model} удален из избранного!`);
        }
        
        // Сохраняем в localStorage
        localStorage.setItem('ladaFavorites', JSON.stringify(favorites));
        
        // Обновляем статистику
        updateStats();
    }
    
    // Функция обновления кнопки избранного в модальном окне
    function updateFavoriteButton(isFavorited) {
        if (isFavorited) {
            addToFavoritesBtn.innerHTML = '<i class="fas fa-star"></i> Удалить из избранного';
            addToFavoritesBtn.classList.add('favorited');
        } else {
            addToFavoritesBtn.innerHTML = '<i class="far fa-star"></i> Добавить в избранное';
            addToFavoritesBtn.classList.remove('favorited');
        }
    }
    
    // Функция обновления всех кнопок избранного в галерее
    function updateAllFavoriteButtons() {
        const cards = document.querySelectorAll('.car-card');
        
        cards.forEach(card => {
            const model = card.dataset.model;
            const favoriteBtn = card.querySelector('.favorite-btn');
            
            // Находим соответствующий автомобиль в данных
            const car = carsData.find(c => c.model.toLowerCase() === model);
            
            if (car) {
                const isFavorited = favorites.some(fav => fav.id === car.id);
                
                if (isFavorited) {
                    favoriteBtn.innerHTML = '<i class="fas fa-star"></i>';
                    card.classList.add('favorited');
                } else {
                    favoriteBtn.innerHTML = '<i class="far fa-star"></i>';
                    card.classList.remove('favorited');
                }
            }
        });
    }
    
    // Функция фильтрации галереи
    function filterGallery() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        const selectedPrice = priceFilter.value;
        
        const cards = document.querySelectorAll('.car-card');
        let visibleCount = 0;
        
        cards.forEach(card => {
            const model = card.dataset.model;
            const description = card.dataset.description;
            const category = card.dataset.category;
            const price = parseInt(card.dataset.price);
            
            const matchesSearch = !searchTerm || 
                model.includes(searchTerm) || 
                description.includes(searchTerm);
            
            const matchesCategory = !selectedCategory || category === selectedCategory;
            
            let matchesPrice = true;
            if (selectedPrice === 'budget') {
                matchesPrice = price <= 1000000;
            } else if (selectedPrice === 'medium') {
                matchesPrice = price > 1000000 && price <= 2000000;
            } else if (selectedPrice === 'premium') {
                matchesPrice = price > 2000000;
            }
            
            if (matchesSearch && matchesCategory && matchesPrice) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Если ничего не найдено, показываем сообщение
        if (visibleCount === 0 && carsData.length > 0) {
            showNoResultsMessage();
        } else {
            removeNoResultsMessage();
        }
    }
    
    // Функция показа сообщения "ничего не найдено"
    function showNoResultsMessage() {
        if (!document.querySelector('.no-results')) {
            const message = document.createElement('div');
            message.className = 'no-results placeholder';
            message.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить параметры поиска или фильтры</p>
            `;
            gallery.appendChild(message);
        }
    }
    
    // Функция удаления сообщения "ничего не найдено"
    function removeNoResultsMessage() {
        const message = document.querySelector('.no-results');
        if (message) {
            message.remove();
        }
    }
    
    // Функция обновления статистики
    function updateStats() {
        modelCount.textContent = carsData.length;
        favoriteCount.textContent = favorites.length;
        
        // Рассчитываем среднюю цену
        if (carsData.length > 0) {
            const totalPrice = carsData.reduce((sum, car) => sum + car.priceValue, 0);
            const averagePrice = Math.round(totalPrice / carsData.length);
            avgPrice.textContent = formatPrice(averagePrice) + ' ₽';
        } else {
            avgPrice.textContent = '0 ₽';
        }
    }
    
    // Функция форматирования цены
    function formatPrice(price) {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    
    // Функция показа/скрытия индикатора загрузки
    function showLoading(show) {
        loading.style.display = show ? 'flex' : 'none';
    }
    
    // Функция показа уведомления
    function showNotification(message) {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(90deg, #ff3333, #ff6b6b);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            z-index: 1001;
            animation: slideInRight 0.3s ease-out, fadeOut 0.3s ease-out 2.7s;
            font-family: 'Roboto', sans-serif;
            font-weight: 600;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Удаляем уведомление через 3 секунды
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
        
        // Добавляем CSS для анимации уведомления
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Функция анимации карточек
    function animateCards() {
        const cards = document.querySelectorAll('.car-card');
        
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }
    
    // Функция создания эффекта частиц
    function createParticles() {
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Случайные параметры
            const size = Math.random() * 3 + 1;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const opacity = Math.random() * 0.3 + 0.1;
            const animationDuration = Math.random() * 20 + 10;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.opacity = opacity;
            particle.style.animation = `float ${animationDuration}s infinite ease-in-out`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            
            document.body.appendChild(particle);
        }
    }
    
    // Автоматическая загрузка данных при загрузке страницы
    fetchLadaData();
});