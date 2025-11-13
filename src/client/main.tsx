import React, { use } from "react";
import ReactDOM from "react-dom/client";
import "./webpack-workaround";

// @ts-expect-error
import { createFromFetch } from "react-server-dom-webpack/client";

const root = document.getElementById("app")!;
const chunk = createFromFetch(fetch("http://localhost:3000"));
const Container: React.FC = () => use(chunk);
ReactDOM.createRoot(root).render(<Container />);
