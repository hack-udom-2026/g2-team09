// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.querySelector("input");
const button = document.querySelector(".add-button");
const list = document.querySelector("ul");

function setupItem(item) {
  const text = item.textContent;
  item.textContent = "";

  const span = document.createElement("span");
  span.textContent = text;

  const del = document.createElement("button");
  del.textContent = "ลบ";
  del.className = "delete";

  item.append(span, del);
}

document.querySelectorAll("ul li").forEach(setupItem);

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  const item = document.createElement("li");
  item.textContent = text;
  setupItem(item);
  list.appendChild(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
    return;
  }

  const span = event.target;
  if (span.tagName !== "SPAN") return;

  const newText = prompt("แก้ชื่อการบ้าน", span.textContent);
  if (newText !== null && newText.trim() !== "") {
    span.textContent = newText.trim();
  }
});
