function generatePassword() {
  const length = parseInt(document.getElementById("length").value);
  const hasUpper = document.getElementById("uppercase").checked;
  const hasLower = document.getElementById("lowercase").checked;
  const hasNumbers = document.getElementById("numbers").checked;
  const hasSymbols = document.getElementById("symbols").checked;
  const output = document.getElementById("passwordOutput");

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}<>?/|";

  let chars = "";

  if (hasUpper) chars += upper;
  if (hasLower) chars += lower;
  if (hasNumbers) chars += numbers;
  if (hasSymbols) chars += symbols;

  if (!chars) {
    output.value = "Select at least one option";
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  output.value = password;
}

function copyPassword() {
  const output = document.getElementById("passwordOutput");
  if (!output.value) return;

  output.select();
  document.execCommand("copy");
  alert("Password copied to clipboard!");
}