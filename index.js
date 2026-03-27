let textArea = document.getElementById("text");

textArea.addEventListener("input", function () {
  let text = textArea.value;

  let characters = text.length;
  let words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  document.getElementById("charCount").innerText = characters;
  document.getElementById("wordCount").innerText = words;

  // Progress bar (max 200 chars)
  let percent = Math.min((characters / 200) * 100, 100);
  let bar = document.getElementById("progressBar");
  bar.style.width = percent + "%";

  // Status message
  let status = document.getElementById("status");

  if (characters < 50) {
    status.innerText = "Keep typing... ✍️";
  } else if (characters < 150) {
    status.innerText = "Nice progress 👍";
  } else {
    status.innerText = "You're writing a lot 🔥";
  }
});
