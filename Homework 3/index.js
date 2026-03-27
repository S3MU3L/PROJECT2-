function checkPassword() {
  let password = document.getElementById("password").value;
  let result = document.getElementById("result");
  let bar = document.getElementById("strengthBar");

  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength === 0) {
    bar.style.width = "0%";
    result.innerText = "";
  } else if (strength === 1) {
    bar.style.width = "25%";
    bar.style.backgroundColor = "red";
    result.innerText = "Very Weak ❌";
  } else if (strength === 2) {
    bar.style.width = "50%";
    bar.style.backgroundColor = "orange";
    result.innerText = "Weak ⚠️";
  } else if (strength === 3) {
    bar.style.width = "75%";
    bar.style.backgroundColor = "yellow";
    result.innerText = "Good 👍";
  } else {
    bar.style.width = "100%";
    bar.style.backgroundColor = "green";
    result.innerText = "Strong 💪";
  }
}

function togglePassword() {
  let input = document.getElementById("password");

  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}
