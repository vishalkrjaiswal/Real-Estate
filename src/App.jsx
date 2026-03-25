import React from "react";
import Header from "./components/Header";
import realState from "./assets/Real State.jpg";

function App() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <section
        className="flex-1 w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${realState})` }}
      >
        <h1 className="text-black text-4xl font-bold">
          Welcome to Provident
        </h1>
      </section>

    </div>
  );
}

export default App;