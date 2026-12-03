const divEl = document.getElementById("div");
const btnEl = document.getElementById("btn");

console.log(divEl);

// Initial pink background
divEl.setAttribute("style", "background-color: pink");

function changeDiv() {
  console.log(divEl);
  divEl.setAttribute("style", "background-color: yellow");
}

btnEl.addEventListener("click", changeDiv);