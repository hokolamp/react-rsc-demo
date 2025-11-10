import type {} from "react/canary";
import React, { use } from "react";
import ReactDOM from "react-dom/client";
import { Clock } from "./Clock";

// @ts-expect-error
globalThis.__webpack_chunk_load__ = async (chunkId: string) => {
  console.log(`Chunk '${chunkId}' is loaded`);
};

// @ts-expect-error
globalThis.__webpack_require__ = (moduleId: string) => {
  console.info(moduleId);
  if (moduleId === "Clock.tsx") {
    return {
      Clock,
    };
  } else {
    throw new Error(`Unknown module ID '${moduleId}'`);
  }
};

// @ts-expect-error
globalThis.__webpack_require__.u = (chunkId: string) => {
  console.info(`Getting URL for chunk '${chunkId}'`);
};

// @ts-expect-error
globalThis.__webpack_get_script_filename__ = (chunkId: string) => {
  console.info(`Getting filename for chunk '${chunkId}'`);
  return `/js/${chunkId}.js`;
};

async function render() {
  // @ts-expect-error
  const { createFromFetch } = await import("react-server-dom-webpack/client");

  const dataFromServer = `1:I["Clock.tsx",["pika"],"Clock"]
0:["$","div",null,{"children":[["$","h1",null,{"children":"React Server Components example"}],[["$","p",null,{"children":"Hello, world!"}],["$","$L1",null,{}]]]}]
`;
  /*
const dataFromServer = `0:["$","div",null,{"children":[["$","h1",null,{"children":"React Server Components example"}],["$","p",null,{"children":"Hello, world!"}]]}]
`;
*/

  const root = document.getElementById("app")!;
  const chunk = createFromFetch(fetch("http://localhost:3000/"));

  const Container: React.FC = () => {
    return use(chunk);
  };

  ReactDOM.createRoot(root).render(<Container />);
}

render();
