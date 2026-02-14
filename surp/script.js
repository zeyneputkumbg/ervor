function checkPassword() {
  const password = document.getElementById("password").value;

  if (password === "150425") {
    window.location.href = "gifts.html"; // doğruysa yönlendir
  } else {
    window.location.href = "repeat.html"; // yanlışsa "sana inanamıyorum" sayfası
  }
}