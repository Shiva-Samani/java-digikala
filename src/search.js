// src/search.js

// لیست پیشنهادهای جستجو
export const suggestions = [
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


// یکسان‌سازی حروف فارسی و عربی
function normalize(text) {
    return String(text)
        .toLowerCase()
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .trim();
}


// جستجوی دسکتاپ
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
    const query = normalize(text);

    if (query === "") {
        list.classList.add("hidden");
        list.innerHTML = "";
        return;
    }

    const results = suggestions
        .filter((s) => normalize(s).includes(query))
        .slice(0, 6);

    list.innerHTML = "";

    if (results.length === 0) {
        const noResult = document.createElement("li");
        noResult.className = "px-3 py-2 text-[13px] text-[#81858b]";
        noResult.textContent = "نتیجه‌ای پیدا نشد";
        list.appendChild(noResult);
    } else {
        results.forEach((s) => {
            const item = document.createElement("li");

            item.className =
                "sug-item px-3 py-2 text-[13px] text-[#333] rounded-lg cursor-pointer hover:bg-[#f0f0f1]";

            item.textContent = s;
            list.appendChild(item);
        });
    }

    list.classList.remove("hidden");
}


    // هنگام تایپ
    input.addEventListener("input", () => {
        showResults(input.value);
    });


    // هنگام ورود به کادر جستجو
    input.addEventListener("focus", () => {
        showResults(input.value);
    });


    // انتخاب پیشنهاد
    list.addEventListener("click", (e) => {

        const item = e.target.closest(".sug-item");

        if (!item) return;

        input.value = item.textContent.trim();

        list.classList.add("hidden");

    });


    // کلیک بیرون از کادر
    document.addEventListener("click", (e) => {

        if (!box.contains(e.target)) {
            list.classList.add("hidden");
        }

    });


    // کلید Escape
    input.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            list.classList.add("hidden");
        }

    });

}


// اجرای جستجوی دسکتاپ
initSearch();