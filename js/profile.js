// Функция переключения редактирования профиля
function toggleEditProfile() {
    const form = document.getElementById('edit-profile-form');
    if (form.style.display === 'none') {
      form.style.display = 'block';
      // Заполняем поля текущими данными
      document.getElementById('profile-phone').value = '+79001234567';
      document.getElementById('profile-email').value = 'ivan@example.com';
    } else {
      form.style.display = 'none';
    }
  }
  
  // Обработчик формы обновления профиля
  document.getElementById('update-profile-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const phone = document.getElementById('profile-phone').value;
    const email = document.getElementById('profile-email').value;
    
    // Валидация
    let isValid = true;
    
    // Валидация телефона
    const phonePattern = /^[\+\d]+$/;
    if (!phonePattern.test(phone)) {
      document.getElementById('phone-error').textContent = 'Телефон должен содержать только цифры и знак +';
      isValid = false;
    } else {
      document.getElementById('phone-error').textContent = '';
    }
    
    // Валидация email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      document.getElementById('email-error').textContent = 'Введите корректный email';
      isValid = false;
    } else {
      document.getElementById('email-error').textContent = '';
    }
    
    if (isValid) {
      // Здесь будет отправка данных на сервер
      console.log('Данные профиля обновлены:', { phone, email });
      showNotification('Данные профиля успешно обновлены', 'success');
      toggleEditProfile();
    }
  });