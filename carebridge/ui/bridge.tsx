import { createRoot, type Root } from "react-dom/client";
import {
  RecordGrid,
  type GridProps,
} from "./packages/ui/src/organisms/record-grid";
import css from "./packages/ui/src/theme.css";
class CareGrid extends HTMLElement {
  private root?: Root;
  connectedCallback() {
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = css;
    const target = document.createElement("div");
    shadow.replaceChildren(style, target);
    this.root = createRoot(target);
    this.dispatchEvent(new CustomEvent("grid-ready", { bubbles: true }));
  }
  set config(value: GridProps) {
    this.root?.render(<RecordGrid {...value} />);
  }
  disconnectedCallback() {
    const old = this.root;
    queueMicrotask(() => old?.unmount());
  }
}
customElements.define("care-grid", CareGrid);
