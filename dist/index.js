import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// @ts-expect-error
import { renderToPipeableStream } from "react-server-dom-webpack/server";
const App = () => (_jsx(Page, { children: _jsx("p", { children: "Hello, world!" }) }));
const Page = ({ children }) => (_jsxs("div", { children: [_jsx("h1", { children: "RSC example" }), children] }));
// @ts-expect-error
renderToPipeableStream(_jsx(App, {})).pipe(process.stdout);
