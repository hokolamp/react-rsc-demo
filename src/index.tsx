// @ts-expect-error
import { renderToPipeableStream } from "react-server-dom-webpack/server";

import { App } from "./app/App.js";

renderToPipeableStream(<App />).pipe(process.stdout);
