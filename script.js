const cancelBtn = document.getElementById('cancel-btn');
const nothingBtn = document.getElementById('nothing-btn');
const message = document.getElementById('message');

// 1. ФУНКЦИЯ: Убегающая кнопка "Отмена"
cancelBtn.addEventListener('mouseover', function() {
    // Генерируем случайные координаты
    const x = Math.random() * (window.innerWidth - cancelBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - cancelBtn.clientHeight);
    
    // Перемещаем кнопку в случайное место экрана
    cancelBtn.style.position = 'absolute';
    cancelBtn.style.left = x + 'px';
    cancelBtn.style.top = y + 'px';
});

// 2. ФУНКЦИЯ: Обработка кнопки "Ничего"
nothingBtn.onclick = function() {
    message.innerText = "Скромность украшает мужчину! С праздником! 🎁";
    message.classList.remove('hidden');
    
    // Добавим немного конфетти в консоль для прикола
    console.log("🎉 ПРАЗДНИЧНЫЙ ВЗРЫВ! 🎉");
};

// 3. ФУНКЦИЯ: Если всё-таки поймали "Отмену"
cancelBtn.onclick = function() {
    alert("Как ты её поймал?! Ладно, отмена так отмена...");
};