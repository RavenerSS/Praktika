// Обработчик формы регистрации
document.getElementById('registration-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value;
    const phone = document.getElementById('reg-phone').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const passwordConfirm = document.getElementById('reg-password-confirm').value;
    const confirm = document.getElementById('reg-confirm').checked;
    
    // Валидация
    let isValid = true;
    
    // Валидация имени
    const namePattern = /^[А-Яа-яЁё\s\-]+$/;
    if (!namePattern.test(name)) {
      isValid = false;
    }
    
    // Валидация телефона
    const phonePattern = /^[\+\d]+$/;
    if (!phonePattern.test(phone)) {
      isValid = false;
    }
    
    // Валидация email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      isValid = false;
    }
    
    // Валидация пароля
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{7,}$/;
    if (!passwordPattern.test(password)) {
      isValid = false;
    }
    
    if (password !== passwordConfirm) {
      isValid = false;
    }
    
    if (!confirm) {
      isValid = false;
    }
    
    if (isValid) {
      // Здесь будет отправка данных на сервер
      localStorage.setItem('userLoggedIn', 'true');
      localStorage.setItem('userData', JSON.stringify({ name, email, phone }));
      showNotification('Регистрация прошла успешно!', 'success');
      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 1000);
    } else {
      showNotification('Пожалуйста, проверьте правильность заполнения полей', 'error');
    }
  });