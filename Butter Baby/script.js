// ===== SCROLL REVEAL (safe) =====
const reveals = document.querySelectorAll(".reveal");
if (reveals.length) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("show");
      });
    },
    { threshold: 0.15 }
  );
  reveals.forEach(el => observer.observe(el));
}

// ===== COPY CA (safe) =====
const copyBtn = document.getElementById("copyCA");
const caText = document.getElementById("caText");

if (copyBtn && caText) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(caText.textContent.trim());
      copyBtn.textContent = "Copied";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1000);
    } catch {
      // fallback
      const range = document.createRange();
      range.selectNodeContents(caText);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
      sel.removeAllRanges();
    }
  });
}

// ===== SIMPLE PFP GENERATOR (THIS IS THE FIX) =====
const canvas = document.getElementById("pfpCanvas");
const ctx = canvas?.getContext("2d");

const promptInput = document.getElementById("promptInput");
const applyBtn = document.getElementById("applyPrompt");
const downloadBtn = document.getElementById("downloadBtn");

if (!canvas || !ctx || !promptInput || !applyBtn || !downloadBtn) {
  console.error("PFP generator elements not found.");
} else {
  const babyImg = new Image();
  babyImg.src = "assets/butterbaby.png";

  babyImg.onload = () => render();

  function render() {
    const prompt = promptInput.value.toLowerCase();

    // BACKGROUND
    let bg = "#FFD93D"; // default yellow
    if (prompt.includes("pink")) bg = "#FFC0CB";
    if (prompt.includes("blue")) bg = "#AEEFFF";
    if (prompt.includes("night")) bg = "#0B0F18";

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // IMAGE
    const size = canvas.width * 0.82;
    const x = (canvas.width - size) / 2;
    const y = (canvas.height - size) / 2;
    ctx.drawImage(babyImg, x, y, size, size);

    // GLOW
    if (prompt.includes("glow")) {
      const g = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        40,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width / 1.3
      );
      g.addColorStop(0, "rgba(255,255,255,0.35)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // STICKER BORDER
    if (prompt.includes("sticker")) {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 18;
      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    }

    // CAPTION
    if (prompt.includes("caption")) {
      ctx.fillStyle = "#111";
      ctx.fillRect(0, canvas.height - 110, canvas.width, 110);
      ctx.fillStyle = "#FFD93D";
      ctx.font = "900 48px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        "BUTTER BABY",
        canvas.width / 2,
        canvas.height - 55
      );
    }
  }

  applyBtn.addEventListener("click", render);

  downloadBtn.addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = "butterbaby-pfp.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  });

  // initial render
  promptInput.value = "yellow glow";
  render();
}
