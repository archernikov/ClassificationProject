"use strict";

const statement = document.querySelector("#statement-dialog");
document.querySelector("#read-statement").addEventListener("click", () => statement.showModal());
statement.querySelector("[data-close]").addEventListener("click", () => statement.close());
statement.addEventListener("click", event => {
  if (event.target !== statement) return;
  const bounds = statement.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) statement.close();
});
