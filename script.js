const lower = "abcdefghijklmnopqrstuvwxyz";
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+[]{}<>?";

function generatePassword() {
  let length = Number(document.getElementById("length").value);
  let chars = lower;

  if (document.getElementById("upper").checked) {
    chars += upper;
  }

  if (document.getElementById("numbers").checked) {
    chars += numbers;
  }

  if (document.getElementById("symbols").checked) {
    chars += symbols;
  }

  if (!length) return;

  let password = "";

  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  document.getElementById("result").innerText = password;
}

function copyPassword() {
  const text = document.getElementById("result").innerText;
  navigator.clipboard.writeText(text);
}
