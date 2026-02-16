export default function(containerElement){
  let headerElement = document.createElement("h1");
  headerElement.innerText = "Contact Us";
  containerElement.appendChild(headerElement);

  let formElement = document.createElement("form");
  formElement.classList.add("contact")
  containerElement.appendChild(formElement);

  let pElement1 = document.createElement("p");
  formElement.appendChild(pElement1);
  let firstNameLabel = document.createElement("label");
  firstNameLabel.innerText = "First Name"
  firstNameLabel.setAttribute("for", "firstNameInput");
  pElement1.appendChild(firstNameLabel);
  let firstNameInput = document.createElement("input");
  firstNameInput.setAttribute("id", "firstNameInput");
  firstNameInput.setAttribute("type", "text");
  pElement1.appendChild(firstNameInput);

  let pElement2 = document.createElement("p");
  formElement.appendChild(pElement2);
  let surnameLabel = document.createElement("label");
  surnameLabel.setAttribute("for", "surnameInput");
  surnameLabel.innerText = "Surname";
  pElement2.appendChild(surnameLabel);
  let surnameInput = document.createElement("input");
  surnameInput.setAttribute("id", "surnameInput");
  surnameInput.setAttribute("type", "text");
  pElement2.appendChild(surnameInput);

  let pElement3 = document.createElement("p");
  formElement.appendChild(pElement3);
  let emailLabel = document.createElement("label");
  emailLabel.innerText = "Email";
  emailLabel.setAttribute("for", "emailInput");
  pElement3.appendChild(emailLabel);
  let emailInput = document.createElement("input");
  emailInput.setAttribute("id", "emailInput");
  emailInput.setAttribute("type", "email");
  pElement3.appendChild(emailInput);

  let pElement4 = document.createElement("p");
  formElement.appendChild(pElement4);
  let messageLabel = document.createElement("label");
  messageLabel.innerText = "Message";
  messageLabel.setAttribute("for", "messageInput");
  pElement4.appendChild(messageLabel);
  let messageInput = document.createElement("textarea");
  messageInput.setAttribute("id", "messageInput");
  messageInput.setAttribute("rows", "8");
  pElement4.appendChild(messageInput);

  let buttonElement = document.createElement("button");
  buttonElement.innerText = "Submit Inquiry";
  formElement.appendChild(buttonElement);
}