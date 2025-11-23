// Получаем экран
const display = document.getElementById("display");

// Получаем историю
const historyBox = document.getElementById("history");

// Получаем все кнопки
const buttons = document.querySelectorAll(".btn");

// Массив для истории
let history = [];

// Функция добавления в историю
function addToHistory(expression, result) {
  // Формируем строку
  const record = `${expression} = ${result}`;

  // Добавляем в массив
  history.unshift(record);

  // Ограничиваем историю 10 пунктами
  if (history.length > 10) history.pop();

  // Обновляем отображение истории
  historyBox.innerHTML = history.join("<br>");
}

// Функция проверки двойных операторов
function fixOperators(value) {
  // Если заканчивается оператором + новый оператор → заменяем
  return value.replace(/([+\-*/]){2,}/g, "$1");
}

// Назначаем обработчик каждой кнопке
buttons.forEach((btn) => {
  // Реакция на клик
  btn.addEventListener("click", () => {
    // Получаем текст кнопки
    const val = btn.textContent;

    // Кнопка очистки
    if (btn.classList.contains("clear")) {
      display.value = "";
      return;
    }

    // Кнопка удаления символа
    if (btn.classList.contains("delete")) {
      display.value = display.value.slice(0, -1);
      return;
    }

    // Кнопка смены темы
    if (btn.classList.contains("theme")) {
      document.body.classList.toggle("dark");
      return;
    }

    // Кнопка равно
    if (btn.classList.contains("equals")) {
      try {
        // Сохраняем выражение
        const expression = display.value;

        // Вычисляем
        const result = Function("return " + display.value)();

        // Обновляем экран
        display.value = result;

        // Записываем в историю
        addToHistory(expression, result);
      } catch (e) {
        display.value = "Ошибка";
      }
      return;
    }

    // Добавляем символ
    display.value += val;

    // Исправляем двойные операторы
    display.value = fixOperators(display.value);
  });
});

// Поддержка клавиатуры
document.addEventListener("keydown", (e) => {
  // Разрешённые клавиши
  const allowed = "0123456789+-*/.";

  // Если цифра или оператор
  if (allowed.includes(e.key)) {
    display.value += e.key;
    display.value = fixOperators(display.value);
  }

  // Backspace
  if (e.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }

  // Enter → равно
  if (e.key === "Enter") {
    document.querySelector(".equals").click();
  }
});
