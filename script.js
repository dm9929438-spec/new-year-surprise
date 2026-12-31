let isOpened = false;

function openSurprise() {
  const msg = document.getElementById("message");
  const btn = document.querySelector("button");

  if (isOpened) {
    msg.style.animation = "none";
    void msg.offsetHeight; // reflow to replay animation
    msg.style.animation = "appear 1s ease";
    return;
  }

  isOpened = true;
  msg.innerHTML = `
    <h2>Happy New Year, Khushi! 🎉</h2>
    <p>
      I hope you always keep smiling and stay happy. May all your dreams come true.
      May you achieve great success in life.<br><br>
      Never stop believing in yourself. Keep growing, keep shining and enjoy every
      beautiful moment of your life.<br><br>
      I genuinely wish you endless happiness and a wonderful future.
      Always stay happy, Khushi! ❤️
    </p>
    <h3>With best wishes,<br>Deepak Maurya ✨</h3>
  `;

  if (btn) btn.textContent = "Replay Animation ✨";
  launchConfetti();
}

function launchConfetti() {
  const colors = ["#ff4da6", "#a855f7", "#ffb6dc", "#fde047", "#ffffff"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.textContent = i % 5 === 0 ? "✨" : "●";
    piece.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}vw;
      top: -20px;
      color: ${colors[i % colors.length]};
      font-size: ${10 + Math.random() * 12}px;
      pointer-events: none;
      z-index: 999;
      transition: transform 4s ease-out, opacity 4s ease-out;
    `;
    document.body.appendChild(piece);

    requestAnimationFrame(() => {
      piece.style.transform = `translateY(${75 + Math.random() * 30}vh) rotate(${Math.random() * 360}deg)`;
      piece.style.opacity = "0";
    });

    setTimeout(() => piece.remove(), 4200);
  }
}