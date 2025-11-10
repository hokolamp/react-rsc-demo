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
      <Clock />
    </Page>
  );
};
