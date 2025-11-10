import { Suspense } from "react";
import { Delay } from "./Delay.js";
import { Page } from "./Page.js";

/*
const Clock = registerClientReference(
  function () {
    throw new Error(
      "Attempted to call Clock() from the server but Clock is on the client..."
    );
  },
  "src/client/Clock.tsxa",
  "Clocka"
);
*/
const Clock = {
  $$typeof: Symbol.for("react.client.reference"),
  $$id: "src/client/Clock.tsx#Clock",
} as unknown as React.ComponentType;

export const App: React.FC = () => {
  return (
    <Page>
      <p>Hello, world!</p>
      <Suspense fallback={<p>Loading delay...</p>}>
        <Delay seconds={5} />
      </Suspense>
      <Clock />
    </Page>
  );
};
