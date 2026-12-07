// src/countdown.js
// تایمر شگفت‌انگیز (ساعت:دقیقه:ثانیه)

// تبدیل عدد انگلیسی به فارسی  (5 -> ۵)
function toFa(num) {
  return String(num)
    .padStart(2, "0")
    .replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
}

// چند ثانیه تا نیمه‌شب مانده؟
function secondsToMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0); // ساعت ۰۰:۰۰ فردا
  return Math.floor((midnight - now) / 1000);
}

export function initCountdown() {
  // همه‌ی تایمرها (موبایل و دسکتاپ) که data-countdown دارند
  const timers = document.querySelectorAll("[data-countdown]");
  if (timers.length === 0) return;

  function tick() {
    const total = secondsToMidnight();

    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;

    timers.forEach((timer) => {
      // سه تا span: ساعت، دقیقه، ثانیه (دو نقطه‌ها <i> هستند و span نیستند)
      const boxes = timer.querySelectorAll("span");

      // مقدارها به ترتیب
      let values = [hours, minutes, seconds]; // چپ به راست 

      // 
      if (getComputedStyle(timer).direction === "rtl") {
        values = values.reverse(); // [ثانیه، دقیقه، ساعت]
      }

      boxes[0].textContent = toFa(values[0]);
      boxes[1].textContent = toFa(values[1]);
      boxes[2].textContent = toFa(values[2]);
    });
  }

  tick(); // یک بار همین الان
  setInterval(tick, 1000); // بعد هر ۱ ثانیه
}

initCountdown();
