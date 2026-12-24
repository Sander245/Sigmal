//-----imports-----
import { createClient } from "matrix-js-sdk";
//-----consts-----
const form = document.querySelector(".chat-form");
const chatinput = document.querySelector(".chat-input");
const chattab = document.querySelector(".chat");
const chat = document.querySelector(".chat-tab");
const chatbutton = document.getElementById("chatbutton");
const sidebar = document.querySelector(".sidebar");
let currenttab = "none";
const sidebarbuttons = ["Chat"];
//-----functions/classes-----
function spawnbuttons() {
  sidebarbuttons.forEach((x) => {
    const el = document.createElement("button");
    el.innerText = x;
    el.addEventListener("click", (e) => {
      changetab(toclassname(x));
      console.log(toclassname(x));
    });
    sidebar.append(el);
  });
}
function changetab(tab) {
  currenttab = tab;
  const lowercase = sidebarbuttons.map((x) => toclassname(x));
  for (const x of lowercase) {
    if (x === tab) {
      document.querySelector(`.${x}`).style.display = "flex";
    } else {
      document.querySelector(`.${x}`).style.display = "none";
    }
  }
}
function toclassname(name) {
  return name.toLowerCase().replaceAll(" ", "-");
}
//-----listeners-----
form.addEventListener("submit", (e) => {
  e.preventDefault();
  chatinput.value = "";
});

//-----startup-----
spawnbuttons();