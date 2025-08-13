// console.log("Hello");

import "./style.css";
import { homeContent } from "./home.js";
import { menuContent } from "./menu.js";

homeContent();

let menubtn = document.querySelector("#menu");
menubtn.addEventListener("click", (event) => {
    menuContent();
})