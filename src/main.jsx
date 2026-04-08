import React from 'react'
import ReactDom from 'react-dom/client'
import App from "./App"

console.log(React)
console.log(ReactDom)

ReactDom.createRoot(document.getElementById("root")).render(<App></App>)