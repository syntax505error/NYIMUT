const startBtn = document.getElementById("startBtn");
const messageBox = document.getElementById("messageBox");
const typedText = document.getElementById("typedText");

const fullMessage = [
  "Hi kecil",
  "",
  "Maaf ya, kayaknya aku berlebihan ya?",
  "Aku niatnya cuma bercanda aja, karena mau kasih kamu sesuatu,",
  "Aku mau kasih kamu hadiah,",
  "Maafin aku ya kecil, i love you so much more 💗",
  "",
  "Aku sayang kamu, banget.",
  "Aku ga pernah bohong soal perasaan aku ke kamu",
  "",
  "I really really really like you.",
  "... a lot. (ily) 💌"
].join("\n");

let index = 0;
let isTyping = false;

function typeMessage() {
  if (isTyping) return;
  isTyping = true;
  messageBox.classList.remove("hidden");
  typedText.textContent = "";
  index = 0;

  const interval = setInterval(() => {
    if (index < fullMessage.length) {
      typedText.textContent += fullMessage.charAt(index);
      index++;
    } else {
      clearInterval(interval);
      isTyping = false;
      startBtn.textContent = "Ulang dari awal 💞";
    }
  }, 40);
}

startBtn.addEventListener("click", typeMessage);
