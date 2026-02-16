import "./style.css";
import loadMain from "./main.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

let container = document.createElement("div");
container.classList.add("container");
document.querySelector("#content").appendChild(container);
loadMain(container);

let homeButton = document.querySelector("nav>button:nth-child(1)");
let menuButton = document.querySelector("nav>button:nth-child(2)");
let contactButton = document.querySelector("nav>button:nth-child(3)");

homeButton.addEventListener("click", function(){
  container.replaceChildren();
  loadMain(container);
})

menuButton.addEventListener("click", function(){
  container.replaceChildren();
  loadMenu(container);
})

contactButton.addEventListener("click", function(){
  container.replaceChildren();
  loadContact(container);
})