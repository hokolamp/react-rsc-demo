import { jsx as _jsx } from "react/jsx-runtime";
import { Page } from "./Page.js";
export const App = () => {
    return (_jsx(Page, { children: _jsx("p", { children: "Hello, world!" }) }));
};
