import {mainText} from "./paraText.js"

export default function(contentElement){
  let headerElement = document.createElement("h1");
  headerElement.innerText = "The Restaurant: A Medicore Experience";
  contentElement.append(headerElement);

  let pElement = document.createElement("p");
  pElement.innerText = mainText[0];
  contentElement.append(pElement);

  let headerElement2 = document.createElement("h1");
  headerElement2.innerText = "This is the worst resaurant you will EVER experience!";
  contentElement.append(headerElement2);

  let pElement2 = document.createElement("p");
  pElement2.innerText = mainText[1];
  contentElement.append(pElement2);

  let headerElement3 = document.createElement("h1");
  headerElement3.innerText = "Yep";
  contentElement.append(headerElement3);

  let pElement3 = document.createElement("p");
  pElement3.innerText = mainText[2];
  contentElement.append(pElement3);
}