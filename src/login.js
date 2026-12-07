// src/login.js
// ب «ورود | ثبت‌ نام» یک پنجره 
export function initLogin() {
  // دکمه‌ی ورود در هدر دسکتاپ
  const loginLink = document.querySelector(".login a");
  if (!loginLink) return;

  // ساخت پنجره (پشت‌زمینه‌ی تیره + کادر سفید)
  const overlay = document.createElement("div");
  overlay.className =
    "hidden fixed inset-0 z-[100] bg-black/50 items-center justify-center";

  overlay.innerHTML = `
    <div class="relative w-[400px] max-w-[90%] bg-white rounded-2xl p-6 text-right">
      <button type="button" class="close-btn absolute top-3 left-4 text-[24px] leading-none text-[#81858b] cursor-pointer border-none bg-transparent">×</button>

      <h2 class="text-[18px] font-bold text-[#333] mt-2 mb-2">ورود | ثبت‌نام</h2>
      <p class="text-[13px] text-[#81858b] mb-4">سلام! لطفاً شماره موبایل خود را وارد کنید.</p>

      <input type="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" maxlength="11"
        class="phone w-full h-11 border border-[#e0e0e2] rounded-lg px-3 text-sm outline-none focus:border-[#ef394e]" />
      <p class="error hidden text-[12px] text-[#ef394e] mt-2"></p>

      <button type="button"
        class="submit-btn w-full h-11 mt-4 bg-[#ef394e] text-white text-sm font-bold rounded-lg border-none cursor-pointer">
        ورود
      </button>
    </div>
  `;
  document.body.appendChild(overlay);

  const closeBtn = overlay.querySelector(".close-btn");
  const phone = overlay.querySelector(".phone");
  const error = overlay.querySelector(".error");
  const submit = overlay.querySelector(".submit-btn");

  function openModal() {
    overlay.classList.remove("hidden");
    overlay.classList.add("flex");
    phone.focus();
  }

  function closeModal() {
    overlay.classList.add("hidden");
    overlay.classList.remove("flex");
    error.classList.add("hidden");
    phone.value = "";
  }

  // باز شدن با کلیک روی دکمه)
  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  });

  // بسته شدن: دکمه ×
  closeBtn.addEventListener("click", closeModal);

  // بسته شدن: کلیک روی قسمت تیره بیرون کادر
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  // بسته شدن: کلید Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // فقط عدد وارد شود )
  phone.addEventListener("input", () => {
    phone.value = phone.value.replace(/[^0-9۰-۹]/g, "");
  });

  // دکمه‌ی ورود: بررسی شماره
  submit.addEventListener("click", () => {
    // تبدیل عدد فارسی به انگلیسی برای بررسی
    const value = phone.value.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
    const valid = /^09\d{9}$/.test(value);

    if (!valid) {
      error.textContent = "شماره موبایل معتبر نیست (مثال: 09123456789)";
      error.classList.remove("hidden");
      return;
    }

    error.classList.add("hidden");
    alert("کد تأیید برای شماره " + value + " ارسال شد!");
    closeModal();
  });
}

initLogin();

