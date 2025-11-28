// Обработчик формы добавления объявления
document.getElementById('add-pet-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Сбор данных формы
    const formData = {
      name: document.getElementById('pet-name').value,
      phone: document.getElementById('pet-phone').value,
      email: document.getElementById('pet-email').value,
      register: document.getElementById('register-checkbox').checked ? 1 : 0,
      password: document.getElementById('pet-password').value,
      password_confirmation: document.getElementById('pet-password-confirm').value,
      photo1: document.getElementById('pet-photo1').files[0],
      photo2: document.getElementById('pet-photo2').files[0],
      photo3: document.getElementById('pet-photo3').files[0],
      mark: document.getElementById('pet-mark').value,
      description: document.getElementById('pet-description').value,
      confirm: document.getElementById('pet-confirm').checked ? 1 : 0
    };
    
    // Валидация
    let isValid = true;
    
    // Валидация имени
    const namePattern = /^[А-Яа-яЁё\s\-]+$/;
    if (!namePattern.test(formData.name)) {
      document.getElementById('name-error').textContent = 'Имя должно содержать только кириллицу, пробелы и дефисы';
      isValid = false;
    } else {
      document.getElementById('name-error').textContent = '';
    }
    
    // Валидация телефона
    const phonePattern = /^[\+\d]+$/;
    if (!phonePattern.test(formData.phone)) {
      document.getElementById('phone-error-add').textContent = 'Телефон должен содержать только цифры и знак +';
      isValid = false;
    } else {
      document.getElementById('phone-error-add').textContent = '';
    }
    
    // Валидация email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      document.getElementById('email-error-add').textContent = 'Введите корректный email';
      isValid = false;
    } else {
      document.getElementById('email-error-add').textContent = '';
    }
    
    // Валидация пароля (если регистрация)
    if (formData.register) {
      const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{7,}$/;
      if (!passwordPattern.test(formData.password)) {
        document.getElementById('password-error').textContent = 'Пароль должен содержать минимум 7 символов, 1 цифру, 1 строчную и 1 заглавную букву';
        isValid = false;
      } else {
        document.getElementById('password-error').textContent = '';
      }
      
      if (formData.password !== formData.password_confirmation) {
        document.getElementById('password-confirm-error').textContent = 'Пароли не совпадают';
        isValid = false;
      } else {
        document.getElementById('password-confirm-error').textContent = '';
      }
    }
    
    // Валидация фото
    if (!formData.photo1) {
      document.getElementById('photo1-error').textContent = 'Первое фото обязательно';
      isValid = false;
    } else {
      document.getElementById('photo1-error').textContent = '';
    }
    
    // Валидация согласия
    if (!formData.confirm) {
      document.getElementById('confirm-error').textContent = 'Необходимо согласие на обработку персональных данных';
      isValid = false;
    } else {
      document.getElementById('confirm-error').textContent = '';
    }
    
    if (isValid) {
      // Здесь будет отправка данных на сервер
      console.log('Данные объявления:', formData);
      showNotification('Объявление успешно добавлено', 'success');
      // Очистка формы
      document.getElementById('add-pet-form').reset();
    }
  });