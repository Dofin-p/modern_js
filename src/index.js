// import bar from "./bar.js";
// import foo from "./foo.js";

// bar();
// foo();

import React from "react";
import { createRoot } from "react-dom/client";

const App = () => {
    return <h1>HELLO!</h1>;
};

const root = createRoot(document.getElementById("app"));
root.render(<App />);