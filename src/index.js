// console.log("Hello");

import "./style.css";
import { homeContent } from "./home.js";
import { menuContent } from "./menu.js";
import { contactContent } from "./contact.js";

homeContent();

let homebtn = document.querySelector("#home");
homebtn.addEventListener("click", (event) => {
    homeContent();
})

let menubtn = document.querySelector("#menu");
menubtn.addEventListener("click", (event) => {
    menuContent();
});

let contactbtn = document.querySelector("#contact");
contactbtn.addEventListener("click", (event) => {
    contactContent();
})