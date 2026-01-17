// --- 1. DATA SOAL ---
const questions = [
  {
    question: "What is the difference between var, let, and const?",
    answer:
      "Var is function-scoped. Let and Const are block-scoped. Const cannot be reassigned.",
  },
  {
    question: "What is a Closure in JavaScript?",
    answer:
      "A closure is a function that remembers its outer variables even when executed outside its scope.",
  },
  {
    question: "What does 'this' keyword refer to?",
    answer:
      "'This' refers to the object executing the current function (context).",
  },
  {
    question: "Explain Hoisting.",
    answer:
      "Moving variable and function declarations to the top of their scope before execution.",
  },
  {
    question: "What is the DOM?",
    answer:
      "Document Object Model: An interface treating HTML as a tree structure of nodes.",
  },
];

// --- 2. STATE (STATUS SAAT INI) ---
let currentIndex = 0;
let isFlipped = false;

// --- 3. SELECTORS (AMBIL ELEMEN HTML) ---
const cardContent = document.getElementById("card-content");
const cardLabel = document.getElementById("card-label");
const flipBtnText = document.getElementById("flip-btn-text");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const countText = document.getElementById("count-text");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnFlip = document.getElementById("btn-flip");
const cardContainer = document.getElementById("flashcard");

// Dark Mode Elements
const btnTheme = document.getElementById("btn-theme");
const iconSun = document.getElementById("icon-sun");
const iconMoon = document.getElementById("icon-moon");
const htmlElement = document.documentElement;

// --- 4. LOGIC UTAMA (RENDER) ---
function render() {
  const currentData = questions[currentIndex];

  // Animasi Opacity biar smooth
  cardContent.style.opacity = 0;

  setTimeout(() => {
    if (isFlipped) {
      cardContent.innerText = currentData.answer;
      cardLabel.innerText = "Answer";
      // Ganti warna label jadi hijau
      cardLabel.className =
        "mt-4 text-xs text-green-500 font-bold uppercase tracking-widest";
      flipBtnText.innerText = "Hide Answer";
    } else {
      cardContent.innerText = currentData.question;
      cardLabel.innerText = "Question";
      // Ganti warna label jadi abu-abu
      cardLabel.className =
        "mt-4 text-xs text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest";
      flipBtnText.innerText = "Show Answer";
    }
    cardContent.style.opacity = 1;
  }, 150);

  // Update Progress Bar
  const progress = ((currentIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.innerText = `${Math.round(progress)}%`;
  countText.innerText = `${currentIndex + 1} of ${questions.length}`;

  // Matikan tombol jika di awal/akhir
  btnPrev.disabled = currentIndex === 0;
  btnNext.disabled = currentIndex === questions.length - 1;
}

// --- 5. EVENT HANDLERS (AKSI) ---

function handleFlip() {
  isFlipped = !isFlipped;
  render();
}

function handleNext() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    isFlipped = false; // Reset ke soal
    render();
  }
}

function handlePrev() {
  if (currentIndex > 0) {
    currentIndex--;
    isFlipped = false; // Reset ke soal
    render();
  }
}

// --- 6. DARK MODE SYSTEM ---

// Cek Memori Laptop/Browser saat pertama buka
if (
  localStorage.getItem("theme") === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  htmlElement.classList.add("dark");
  updateIcons(true);
} else {
  htmlElement.classList.remove("dark");
  updateIcons(false);
}

function updateIcons(isDark) {
  if (isDark) {
    iconSun.classList.remove("hidden");
    iconMoon.classList.add("hidden");
  } else {
    iconSun.classList.add("hidden");
    iconMoon.classList.remove("hidden");
  }
}

// Aksi saat tombol dark mode ditekan
btnTheme.addEventListener("click", () => {
  htmlElement.classList.toggle("dark");
  const isDarkNow = htmlElement.classList.contains("dark");
  localStorage.setItem("theme", isDarkNow ? "dark" : "light");
  updateIcons(isDarkNow);
});

// --- 7. PASANG EVENT LISTENER ---
btnFlip.addEventListener("click", handleFlip);
btnNext.addEventListener("click", handleNext);
btnPrev.addEventListener("click", handlePrev);
cardContainer.addEventListener("click", handleFlip); // Klik kartu juga bisa flip

// Jalankan Render Pertama Kali
render();
