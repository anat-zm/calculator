import { mountApp } from "./shell.ts";
import "./style.css";

const root = document.querySelector("#app");
if (!(root instanceof HTMLElement)) {
  throw new Error("App root is missing.");
}

mountApp(root);
