// @ts-expect-error
import rsdws from "react-server-dom-webpack/server";
const { renderToPipeableStream } = rsdws;

import { App } from "./App.js";
import http from "node:http";
import fs from "node:fs";

const bundlerConfig = {
  "src/client/Clock.tsx": {
    id: "Clock.tsx",
    chunks: ["pika", "chu"],
  },
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "", `http://${req.headers.host}`);
  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    fs.createReadStream("dist/client/index.html").pipe(res);
  } else if (url.pathname === "/js/main.js") {
    res.writeHead(200, { "Content-Type": "application/javascript" });
    fs.createReadStream("dist/client/js/main.js").pipe(res);
  } else if (url.pathname === "/rsc") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    renderToPipeableStream(<App />, bundlerConfig).pipe(res);
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(3000, () => console.log("http://localhost:3000"));
