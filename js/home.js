// Данные животных
const petsData = [
    {
      id: 1,
      name: "Бобик",
      kind: "Собака",
      description: "Найдена собака породы лабрадор, рыжего окраса. Очень дружелюбная, откликается на кличку Бобик.",
      image: "ее.jpg",
      mark: "CA-001-SPB",
      district: "Центральный",
      date: "15.06.2025",
      registered: true
    },
    {
      id: 2,
      name: "Мурка",
      kind: "Кошка",
      description: "Найдена кошка, пушистая, серого окраса с белыми лапками. Очень ласковая, приучена к лотку.",
      image: "ккк.jpg",
      mark: "CA-001-SPB",
      district: "Василеостровский",
      date: "12.06.2025",
      registered: true
    },
    {
      id: 3,
      name: "Кеша",
      kind: "Попугай",
      description: "Найден волнистый попугай голубого окраса. Говорит несколько слов, очень общительный.",
      image: "нн.jpg",
      mark: "CA-001-SPB",
      district: "Адмиралтейский",
      date: "10.06.2025",
      registered: false
    },
    {
      id: 4,
      name: "Хома",
      kind: "Хомяк",
      description: "Найден джунгарский хомяк в клетке. Очень активный, с полным комплектом аксессуаров.",
      image: "зз.jpg",
      mark: "CA-001-SPB",
      district: "Центральный",
      date: "08.06.2025",
      registered: false
    },
    {
      id: 5,
      name: "Пушистик",
      kind: "Кролик",
      description: "Найден декоративный кролик белого окраса с черными ушами. Очень пугливый, но не агрессивный.",
      image: "ьь.jpg",
      mark: "CA-001-SPB",
      district: "Василеостровский",
      date: "05.06.2025",
      registered: false
    },
    {
      id: 6,
      name: "Тортила",
      kind: "Черепаха",
      description: "Найдена сухопутная черепаха средних размеров. Активная, хорошо ест овощи и фрукты.",
      image: "шш.jpg",
      mark: "CA-001-SPB",
      district: "Адмиралтейский",
      date: "01.06.2025",
      registered: false
    },
    {
      id: 7,
      name: "Снежок",
      kind: "Кошка",
      description: "Найдена белая кошка с голубыми глазами. Очень нежная и ласковая, приучена к туалету.",
      image: "cc.jpg",
      mark: "CA-002-SPB",
      district: "Центральный",
      date: "18.06.2025",
      registered: true
    },
    {
      id: 8,
      name: "Рыжик",
      kind: "Кот",
      description: "Найден рыжий кот с зелеными глазами. Очень игривый и дружелюбный, любит внимание.",
      image: "zz.jpg",
      mark: "CA-003-SPB",
      district: "Василеостровский",
      date: "20.06.2025",
      registered: false
    }
  ];
  
  let currentPage = 1;
  const cardsPerPage = 4;
  
  // Функция для отображения карточек
  function displayPetsCards(page = 1) {
    const petsCardsContainer = document.getElementById('pets-cards');
    if (!petsCardsContainer) return;
    
    petsCardsContainer.innerHTML = '';
    
    const startIndex = (page - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;
    const currentPets = petsData.slice(startIndex, endIndex);
    
    currentPets.forEach(pet => {
      const card = document.createElement('div');
      card.className = 'col-md-4 col-lg-4 mb-4';
      card.innerHTML = `
        <div class="card pet-card shadow border-0 h-100">
          <img src="${pet.image}" class="card-img-top" alt="${pet.kind} ${pet.name}" style="height: 300px; object-fit: cover; width: 100%;">
          <div class="card-body">
            <h5 class="card-title">${pet.name}</h5>
            <p class="card-text"><strong>${pet.kind}</strong></p>
            <p class="card-text small text-muted">${pet.description}</p>
            <div class="d-flex justify-content-between align-items-center">
              <span class="badge bg-primary">${pet.district}</span>
              <small class="text-muted">${pet.date}</small>
            </div>
          </div>
        </div>
      `;
      petsCardsContainer.appendChild(card);
    });
    
    // Обновляем активную страницу в пагинации
    const paginationItems = document.querySelectorAll('#pets-pagination .page-item');
    paginationItems.forEach((item, index) => {
      if (index + 1 === page) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }
  
  // Функция смены страницы
  function changePage(page) {
    currentPage = page;
    displayPetsCards(page);
  }
  
  // Обработчик формы подписки
  const subscriptionForm = document.getElementById('subscription-form');
  if (subscriptionForm) {
    subscriptionForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('subscription-email').value;
      
      // Простая валидация email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailPattern.test(email)) {
        showNotification('Вы успешно подписались на новости!', 'success');
        subscriptionForm.reset();
      } else {
        showNotification('Пожалуйста, введите корректный email', 'error');
      }
    });
  }
  
  // Инициализация при загрузке страницы
  document.addEventListener('DOMContentLoaded', function() {
    displayPetsCards(1);
  });