 import { categories } from "./menu.js";
import { suggestions } from "./search.js";


// ======================================
// منوی دسته‌بندی موبایل
// ======================================

function initMobileMenu() {

    const menuButton = document.getElementById("mobile-cat-btn");

    if (!menuButton) {
        console.log("دکمه دسته‌بندی موبایل پیدا نشد");
        return;
    }

    // ساخت لایه منو
    const overlay = document.createElement("div");

    overlay.id = "mobile-category-overlay";

    overlay.className =
        "fixed inset-0 z-[100] bg-white flex-col lg:hidden overflow-y-auto";

    overlay.style.display = "none";

    // سربرگ منو
    const header = document.createElement("div");

    header.className =
        "sticky top-0 z-10 bg-white border-b border-gray-200 flex items-center justify-between px-4 py-4";

    const title = document.createElement("h2");

    title.className = "text-base font-bold text-gray-800";
    title.textContent = "دسته‌بندی کالاها";

    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.textContent = "✕";
    closeButton.className = "text-2xl text-gray-600 px-2";

    header.appendChild(title);
    header.appendChild(closeButton);

    // محتوای منو
    const menuContent = document.createElement("div");

    menuContent.className = "p-4";

    // ساخت دسته‌بندی‌ها
    (categories || []).forEach(function (cat) {

        const categoryBox = document.createElement("div");

        categoryBox.className =
            "border-b border-gray-200 py-3";

        const categoryButton = document.createElement("button");

        categoryButton.type = "button";

        categoryButton.className =
            "w-full flex items-center justify-between text-right text-sm font-bold text-gray-800 py-2";

        const categoryName = document.createElement("span");

        categoryName.textContent = cat.title;

        const arrow = document.createElement("span");

        arrow.textContent = "⌄";
        arrow.className = "text-lg";

        categoryButton.appendChild(categoryName);
        categoryButton.appendChild(arrow);

        // بخش گروه‌ها
        const groupsContainer = document.createElement("div");

        groupsContainer.className = "hidden pr-3 pt-3";

        (cat.groups || []).forEach(function (group) {

            const groupBox = document.createElement("div");

            groupBox.className = "mb-4";

            const groupTitle = document.createElement("h3");

            groupTitle.className =
                "font-bold text-sm text-gray-800 mb-2";

            groupTitle.textContent = group.name;

            const itemsContainer = document.createElement("div");

            itemsContainer.className =
                "flex flex-wrap gap-2";

            (group.items || []).forEach(function (item) {

                const itemElement = document.createElement("span");

                itemElement.className =
                    "text-xs text-gray-600 bg-gray-100 rounded-lg px-3 py-2";

                itemElement.textContent = item;

                itemsContainer.appendChild(itemElement);

            });

            groupBox.appendChild(groupTitle);
            groupBox.appendChild(itemsContainer);

            groupsContainer.appendChild(groupBox);

        });

        // باز و بسته کردن هر دسته
        categoryButton.addEventListener("click", function () {

            groupsContainer.classList.toggle("hidden");

            if (groupsContainer.classList.contains("hidden")) {
                arrow.textContent = "⌄";
            } else {
                arrow.textContent = "⌃";
            }

        });

        categoryBox.appendChild(categoryButton);
        categoryBox.appendChild(groupsContainer);

        menuContent.appendChild(categoryBox);

    });

    overlay.appendChild(header);
    overlay.appendChild(menuContent);

    document.body.appendChild(overlay);


    // باز کردن منو
    menuButton.addEventListener("click", function () {

        overlay.style.display = "flex";
 document.body.style.overflow = "hidden";

    });


    // بستن منو
    function closeMenu() {

        overlay.style.display = "none";

        document.body.style.overflow = "";

    }

    closeButton.addEventListener("click", closeMenu);

}


// ======================================
// جستجوی موبایل
// ======================================

function initMobileSearch() {

    const searchInput = document.getElementById("mobile-search");

    const searchBox = document.getElementById("mobile-search-box");

    if (!searchInput || !searchBox) {
        console.log("کادر جستجوی موبایل پیدا نشد");
        return;
    }

    // ساخت لیست پیشنهادها
    const suggestionList = document.createElement("div");

    suggestionList.className =
        "absolute top-full right-0 left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden";

    suggestionList.style.display = "none";

    searchBox.appendChild(suggestionList);


    // یکسان‌سازی حروف فارسی و عربی
    function normalizeText(text) {

        return text
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .trim()
            .toLowerCase();

    }


    // هنگام تایپ کاربر
    searchInput.addEventListener("input", function () {

        const value = normalizeText(searchInput.value);

        suggestionList.innerHTML = "";

        if (value.length === 0) {

            suggestionList.style.display = "none";

            return;

        }

        const filteredSuggestions = (suggestions || []).filter(function (item) {

            return normalizeText(item).includes(value);

        });

        if (filteredSuggestions.length === 0) {

            const noResult = document.createElement("div");

            noResult.className =
                "px-4 py-3 text-sm text-gray-500 text-right";

            noResult.textContent = "موردی پیدا نشد";

            suggestionList.appendChild(noResult);

            suggestionList.style.display = "block";

            return;

        }

        // نمایش حداکثر ۶ پیشنهاد
        filteredSuggestions.slice(0, 6).forEach(function (item) {

            const suggestionItem = document.createElement("div");

            suggestionItem.className =
                "px-4 py-3 text-sm text-gray-700 text-right border-b border-gray-100 cursor-pointer";

            suggestionItem.textContent = item;

            suggestionItem.addEventListener("click", function () {

                searchInput.value = item;

                suggestionList.style.display = "none";

            });

            suggestionList.appendChild(suggestionItem);

        });

        suggestionList.style.display = "block";

    });


    // بستن پیشنهادها با کلیک بیرون از کادر
    document.addEventListener("click", function (event) {

        if (!searchBox.contains(event.target)) {

            suggestionList.style.display = "none";

        }

    });

}


// ======================================
// اجرای توابع
// ======================================

initMobileMenu();

initMobileSearch();