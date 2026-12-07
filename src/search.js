// src/search.js
// جستجوی (دسکتاپ)


const suggestions = [
  "گوشی موبایل سامسونگ",
  "گوشی موبایل اپل آیفون",
  "گوشی موبایل شیائومی",
  "موتورسیکلت کبیرموتور",
  "موتورسیکلت هوندا",
  "یخچال فریزر",
  "ماشین لباسشویی",
  "جارو برقی",
  "کولر گازی",
  "لپ‌تاپ ایسوس",
  "لپ‌تاپ لنوو",
  "هندزفری بی‌سیم",
  "ساعت هوشمند",
  "کفش مردانه",
  "کفش ورزشی",
  "مانتو زنانه",
  "ادکلن مردانه",
  "شامپو مو",
  "کرم ضد آفتاب",
  "روغن موتور خودرو",
  "لاستیک خودرو",
  "کلاه ایمنی موتور",
];

export function initSearch() {
  const box = document.querySelector(".serech-box");
  const input = box ? box.querySelector("input") : null;
  if (!box || !input) return;

  // ساخت کادر پیشنهادها
  const list = document.createElement("ul");
  list.className =
    "hidden absolute top-full right-0 w-[80%] mt-1 bg-white border border-[#eee] " +
    "rounded-xl shadow-lg z-50 list-none m-0 p-2 max-h-[300px] overflow-y-auto";
  box.appendChild(list);

  function showResults(text) {
    const query = text.trim();

    // اگر چیزی تایپ نشده، کادر بسته شود
    if (query === "") {
      list.classList.add("hidden");
      return;
    }

    //د
    const results = suggestions.filter((s) => s.includes(query)).slice(0, 6);

    if (results.length === 0) {
      list.innerHTML =
        '<li class="px-3 py-2 text-[13px] text-[#81858b]">نتیجه‌ای پیدا نشد</li>';
    } else {
      list.innerHTML = results
        .map(
          (s) =>
            `<li class="sug-item px-3 py-2 text-[13px] text-[#333] rounded-lg cursor-pointer hover:bg-[#f0f0f1]">${s}</li>`
        )
        .join("");
    }
    list.classList.remove("hidden");
  }

  // با هر بار تایپ
  input.addEventListener("input", () => showResults(input.value));

  // وقتی دوباره روی کادر کلیک ی
  input.addEventListener("focus", () => showResults(input.value));

  //د
  list.addEventListener("click", (e) => {
    const item = e.target.closest(".sug-item");
    if (!item) return;
    input.value = item.textContent;
    list.classList.add("hidden");
  });

  // کلیک بیرون از کادر جستجو: بسته شود
  document.addEventListener("click", (e) => {
    if (!box.contains(e.target)) list.classList.add("hidden");
  });

  // کلید Escape: بسته شود
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") list.classList.add("hidden");
  });
}

initSearch();
