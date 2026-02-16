import {menuText} from "./paraText.js";

export default function(contentElement){
  let headerElement1 = document.createElement("h1");
  headerElement1.innerText = "Shrimp";
  contentElement.appendChild(headerElement1);

  let pElement1 = document.createElement("p");
  pElement1.innerText = menuText[0];
  contentElement.appendChild(pElement1);
  
  let headerElement2 = document.createElement("h1");
  headerElement2.innerText = "Pizzas";
  contentElement.appendChild(headerElement2);

  let pElement2 = document.createElement("p");
  pElement2.innerText = menuText[1];
  contentElement.appendChild(pElement2);

  let headerElement3 = document.createElement("h1");
  headerElement3.innerText = "Nachos";
  contentElement.appendChild(headerElement3);

  let pElement3 = document.createElement("p");
  pElement3.innerText = menuText[2];
  contentElement.appendChild(pElement3);
}