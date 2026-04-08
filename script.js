// 1. Установка даты: 7 мая 2026 года, 17:00
const eventDate = new Date("May 7, 2026 17:00:00").getTime();

// 2. Логика таймера обратного отсчета
const timer = setInterval(() => {
  const now = new Date().getTime();
  const diff = eventDate - now;

  const timerElement = document.getElementById("timer");

  if (diff < 0) {
    timerElement.innerHTML = "Той басталды!";
    clearInterval(timer);
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  timerElement.innerHTML = `${d}күн ${h}сағ ${m}мин ${s}сек`;
}, 1000);

// 3. Анимация появления элементов при скролле (Fade In)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".fade").forEach(el => observer.observe(el));

// 4. Запуск музыки при первом клике пользователя
window.addEventListener("click", () => {
  const audio = document.getElementById("music");
  if (audio) {
    audio.play().catch(err => console.log("Музыканы қосу мүмкін болмады"));
  }
}, { once: true });

// 5. Функция эффекта конфетти (золотые искры)
function launchConfetti() {
  for (let i = 0; i < 60; i++) {
    const p = document.createElement("div");
    p.innerHTML = "✨";
    p.style.position = "fixed";
    p.style.left = Math.random() * 100 + "vw";
    p.style.top = "-5vh";
    p.style.fontSize = Math.random() * (30 - 15) + 15 + "px";
    p.style.zIndex = "1000";
    p.style.pointerEvents = "none";
    p.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;
    document.body.appendChild(p);
    
    // Удаляем элемент после завершения анимации
    setTimeout(() => p.remove(), 4000);
  }
}

// 6. Обработка формы и отправка в Telegram
document.getElementById("rsvp-form").addEventListener("submit", async function(e) {
  e.preventDefault();
  const nameInput = document.getElementById("name");
  const name = nameInput.value;

  // ТВОИ ДАННЫЕ
  const token = "8693071141:AAGc7uXCPugkroNyp9QcJTN_wYZCqPnVbw8";
  const chatId = "5330888743";

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        chat_id: chatId, 
        text: `🎉 Жаңа қонақ тіркелді!\n👤 Есімі: ${name}\n🎂 Зауре - 50 жас` 
      })
    });

    if (response.ok) {
      launchConfetti();
      alert("Рахмет! Жауабыңыз қабылданды 🎉");
      this.reset();
    } else {
      throw new Error('Ошибка сети');
    }
  } catch (err) {
    alert("Қате кетті! Ботқа /start басылғанын немесе интернетті тексеріңіз.");
  }
});