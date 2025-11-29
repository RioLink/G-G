// POPUP 
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("popupClose");
const openBtns = document.querySelectorAll(".open-popup");

openBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    popup.classList.add("active");
  });
});
closeBtn.addEventListener("click", () => {
  popup.classList.remove("active");
});
window.addEventListener("click", e => {
  if (e.target === popup) popup.classList.remove("active");
});


// form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");

  const nameValue = name.value.trim();
  const emailValue = email.value.trim().toLowerCase();
  const msgValue = msg.value.trim();

  // 
  [name, email, msg].forEach(field => field.classList.remove("error"));

  // name
  if (nameValue.length < 2) {
    alert("Ім'я повинно містити мінімум 2 символи.");
    name.classList.add("error");
    name.scrollIntoView({ behavior: "smooth", block: "center" });
    e.preventDefault();
    return;
  }
  if (!/^[A-Za-zА-Яа-яІіЇїЄєҐґ' -]+$/.test(nameValue)) {
    alert("Ім'я не повинно містити цифр або спеціальних символів.");
    name.classList.add("error");
    name.scrollIntoView({ behavior: "smooth", block: "center" });
    e.preventDefault();
    return;
  }

  // email
  if (!emailValue.includes("@") || !emailValue.includes(".")) {
    alert("Введіть коректний email.");
    email.classList.add("error");
    email.scrollIntoView({ behavior: "smooth", block: "center" });
    e.preventDefault();
    return;
  }

  const atPos = emailValue.indexOf("@");
  const dotPos = emailValue.lastIndexOf(".");
  if (atPos < 1) {
    alert("Email некоректний — частина до '@' занадто коротка.");
    email.classList.add("error");
    email.scrollIntoView({ behavior: "smooth", block: "center" });
    e.preventDefault();
    return;
  }
  if (dotPos < atPos + 2) {
    alert("Email повинен містити крапку після '@'.");
    email.classList.add("error");
    email.scrollIntoView({ behavior: "smooth", block: "center" });
    e.preventDefault();
    return;
  }
  // message
  if (msgValue.length < 3) {
    alert("Повідомлення не може бути порожнім.");
    msg.classList.add("error");
    msg.scrollIntoView({ behavior: "smooth", block: "center" });
    e.preventDefault();
    return;
  }
});