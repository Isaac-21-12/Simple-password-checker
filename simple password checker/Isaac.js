
let input = document.getElementById("pass");
let result = document.getElementById("result");

input.addEventListener("input", function() {
  let p = input.value;
  
  if (p.length < 6) {
    result.textContent = "Weak ❌";
  } else if (p.match(/[A-Z]/) && p.match(/[0-9]/)) {
    result.textContent = "💪Strong ✅ ";
  } else {
    result.textContent = "Medium ⚠️";
  }
});