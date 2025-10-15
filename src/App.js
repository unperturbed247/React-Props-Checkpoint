// App.js
import React from "react";
import Playerslist from "./Playerslist";

const App = () => {
  return (
    <div className="App" style={{ textAlign: "center", padding: "20px" }}>
      <h1>Football Players Gallery</h1>
      <Playerslist />
    </div>
  );
};

export default App;
