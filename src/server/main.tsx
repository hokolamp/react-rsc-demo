// @ts-expect-error
import { renderToPipeableStream } from "react-server-dom-webpack/server";

import http from "node:http";
import { Suspense } from "react";

const Page: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div>
      <h1>RSC example</h1>
      {children}
    </div>
  );
};

const Delay: React.FC<React.PropsWithChildren<{ delay: number }>> = async ({
  delay,
  children,
}) => {
  await new Promise((resolve) => setTimeout(resolve, delay * 1000));
  return (
    <div>
      <p>Delayed for {delay} seconds</p>
      {children}
    </div>
  );
};

const App: React.FC = () => (
  <VisibilityToggle>
    <Suspense fallback={<p>First delay...</p>}>
      <Delay delay={5}>
        <Suspense fallback={<p>Second delay...</p>}>
          <Delay delay={5}>
            <Counter />
          </Delay>
        </Suspense>
      </Delay>
    </Suspense>
  </VisibilityToggle>
);

const VisibilityToggle = {
  $$typeof: Symbol.for("react.client.reference"),
  $$id: "tekito-na-file-id#VisibilityToggle",
} as unknown as React.ComponentType<React.PropsWithChildren>;

const Counter = {
  $$typeof: Symbol.for("react.client.reference"),
  $$id: "tekito-na-file-id#Counter",
} as unknown as React.ComponentType;

const bundlerConfig = {
  "tekito-na-file-id": {
    id: "tekito-na-module-id",
    chunks: ["tekito-na-chunk-name.js"],
  },
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  renderToPipeableStream(<App />, bundlerConfig).pipe(res);
});
server.listen(3000, () => console.log("http://localhost:3000"));
