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
      currenttab = x.toLowerCase();
      console.log(x.toLowerCase());
      //changetabfunction?
    });
    sidebar.append(el);
  });
}
//-----listeners-----
form.addEventListener("submit", (e) => {
  e.preventDefault();
  chatinput.value = "";
});

//TODO: WORK ON MAKING SIDEBAR BUTTONS SPAWNED WITH CODE AND OPENING CHAT
spawnbuttons();