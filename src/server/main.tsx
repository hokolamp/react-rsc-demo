// @ts-expect-error
import rsdws from "react-server-dom-webpack/server";
const { renderToPipeableStream } = rsdws;

import { App } from "./App.js";
import http from "node:http";

const bundlerConfig = {
  "src/client/Clock.tsx": {
    id: "Clock.tsx",
    chunks: ["pika", "chu"],
  },
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  renderToPipeableStream(<App />, bundlerConfig).pipe(res);
});

server.listen(3000, () => console.log("http://localhost:3000"));
