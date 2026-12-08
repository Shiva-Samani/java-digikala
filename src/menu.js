// src/menu.js
// منوی دسته‌بندی کالاها - (دسکتاپ)

export const categories = [
  {
    title: "موبایل",
    groups: [
      { name: "گوشی موبایل", items: ["سامسونگ", "اپل", "شیائومی", "نوکیا", "هوآوی"] },
      { name: "لوازم جانبی", items: ["شارژر", "قاب و کاور", "گلس", "هندزفری", "پاور بانک"] },
      { name: "تبلت و ساعت هوشمند", items: ["تبلت", "ساعت هوشمند", "مچ‌بند"] },
    ],
  },
  {
    title: "لوازم خانگی برقی",
    groups: [
      { name: "آشپزخانه", items: ["یخچال و فریزر", "اجاق گاز", "مایکروویو", "غذاساز", "چای‌ساز"] },
      { name: "نظافت", items: ["جارو برقی", "اتو", "ماشین لباسشویی", "ظرفشویی"] },
      { name: "سرمایش و گرمایش", items: ["کولر گازی", "پنکه", "بخاری", "تصفیه هوا"] },
    ],
  },
  {
    title: "آرایشی و بهداشتی",
    groups: [
      { name: "آرایش", items: ["آرایش صورت", "آرایش چشم", "آرایش لب", "ناخن"] },
      { name: "مراقبت پوست", items: ["کرم", "ضد آفتاب", "شوینده صورت", "ماسک"] },
      { name: "مراقبت مو و بدن", items: ["شامپو", "ادکلن و عطر", "دئودورانت", "ماشین اصلاح"] },
    ],
  },
  {
    title: "مد و پوشاک",
    groups: [
      { name: "مردانه", items: ["پیراهن", "شلوار", "کفش مردانه", "کت و کاپشن"] },
      { name: "زنانه", items: ["مانتو", "روسری و شال", "کفش زنانه", "لباس مجلسی"] },
      { name: "بچگانه", items: ["لباس نوزاد", "لباس پسرانه", "لباس دخترانه", "کفش بچگانه"] },
    ],
  },
  {
    title: "خودرو",
    groups: [
      { name: "لوازم خودرو", items: ["لاستیک", "روغن موتور", "باتری", "تشک و روکش"] },
      { name: "لوازم الکترونیکی", items: ["ضبط و پخش", "دوربین خودرو", "ردیاب GPS", "ردیاب"] },
      { name: "مراقبت از خودرو", items: ["واکس و پولیش", "شوینده", "خوشبوکننده"] },
    ],
  },
  {
    title: "موتور سیکلت",
    groups: [
      { name: "لوازم موتور", items: ["کلاه ایمنی", "دستکش", "لباس سواری", "قفل موتور"] },
      { name: "قطعات", items: ["لاستیک موتور", "زنجیر", "ترمز", "باتری موتور"] },
      { name: "لوازم جانبی", items: ["باک و ساک", "آینه", "پوشش موتور"] },
    ],
  },
];

export function initCategoryMenu() {
  // اولین آیتم منو = «دسته‌بندی کالاها»
  const li = document.querySelector(".nav-list > li:first-child");
  if (!li) return;

  // ساخت کادر منو
  const menu = document.createElement("div");
  menu.className =
    "hidden absolute top-full right-[25px] w-[720px] h-[380px] " +
    "border border-[#eee] rounded-b-xl shadow-lg z-50 bg-white";

  menu.innerHTML = `
    <div class="w-[220px] h-full overflow-y-auto border-l border-[#eee]">
      <ul class="cat-list list-none m-0 p-0"></ul>
    </div>
    <div class="sub-panel flex-1 p-6 overflow-y-auto"></div>
  `;
  li.appendChild(menu);

  const list = menu.querySelector(".cat-list");
  const panel = menu.querySelector(".sub-panel");

  // ساخت لیست دسته‌ها
  categories.forEach((cat, i) => {
    const item = document.createElement("li");
    item.className =
      "cat-item px-4 py-3 text-[13px] text-[#333] cursor-pointer border-r-[3px] border-transparent";
    item.textContent = cat.title;
    item.dataset.index = i;
    list.appendChild(item);
  });

  // نمایش زیرمجموعه‌ی یک دسته
  function showCategory(index) {
    const cat = categories[index];

    list.querySelectorAll(".cat-item").forEach((el) => {
      const active = Number(el.dataset.index) === index;
      el.classList.toggle("bg-[#f5f5f5]", active);
      el.classList.toggle("text-[#ee1c24]", active);
      el.classList.toggle("border-[#ee1c24]", active);
      el.classList.toggle("border-transparent", !active);
    });

    panel.innerHTML = `
      <h3 class="text-[15px] font-bold text-[#ee1c24] mb-4">${cat.title}</h3>
      <div class="grid grid-cols-3 gap-6">
        ${cat.groups
          .map(
            (g) => `
          <div>
            <a href="#" class="block text-[13px] font-bold text-[#333] mb-2 no-underline">${g.name}</a>
            <ul class="list-none m-0 p-0">
              ${g.items
                .map(
                  (it) =>
                    `<li><a href="#" class="block py-1 text-[12px] text-[#666] no-underline hover:text-[#ee1c24]">${it}</a></li>`
                )
                .join("")}
            </ul>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  // با رفتن موس روی هر دسته، زیرمجموعه‌اش باز شود
  list.addEventListener("mouseover", (e) => {
    const item = e.target.closest(".cat-item");
    if (item) showCategory(Number(item.dataset.index));
  });

  // باز و بسته شدن منو
  const open = () => {
    menu.classList.remove("hidden");
    menu.classList.add("flex");
  };
  const close = () => {
    menu.classList.add("hidden");
    menu.classList.remove("flex");
  };

  li.addEventListener("mouseenter", open);
  li.addEventListener("mouseleave", close);

  // پیش‌فرض: دسته‌ی اول انتخاب باشد
  showCategory(0);
}

initCategoryMenu();
