//-----consts-----
const form = document.querySelector(".chat-form");
const chatinput = document.querySelector(".chat-input");
const chattab = document.querySelector(".chat");
const chat = document.querySelector(".chat-tab");
const chatbutton = document.getElementById("chatbutton");
let currenttab = "none";
//-----functions/classes-----

//-----listeners-----
form.addEventListener("submit", (e) => {
  e.preventDefault();
  chatinput.value = "";
});
