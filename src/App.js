import React, { useState } from "react";
import "./style.css";
import Child from "./Child";
import useLocalStorage from "./useLocalStore";
export default function MyApp() {
  const [name, setName] = useState("Surendra");
  const [theme, setTheme] = useLocalStorage("theme", "light");
  function update() {
    setTheme("yellow");
  }

  return (
    <div>
      <button onClick={update}>color udpate</button>
      <h1>Learn React! {theme}</h1>
      <Child name={name} onChangeName={setName} />
    </div>
  );
}
