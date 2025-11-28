// Обработчик формы входа
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Простая валидация
    if (email && password) {
      // Здесь будет отправка данных на сервер
      localStorage.setItem('userLoggedIn', 'true');
      showNotification('Вы успешно вошли в систему!', 'success');
      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 1000);
    } else {
      showNotification('Пожалуйста, заполните все поля', 'error');
    }
  });