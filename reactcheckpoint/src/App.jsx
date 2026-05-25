import React from "react";
import NavBar from "./component/NavBar";
import Mycard from "./component/Mycard";

const App = () => {
  let name = "john";
  return (
    <div>
      <NavBar />
      <h1 className="container text-center">Hello {name ? name : "there!"}</h1>
      {name && (
        <img
          src="https://techland.tn/_next/image?url=https%3A%2F%2Fapi-storage.techland.tn%2Ftechland%2Fproducts%2Fapple-iphone-17-pro-max-2tb-silver-4.avif&w=1920&q=75"
          alt=""
        />
      )}
      <Mycard />
    </div>
  );
};

export default App;
