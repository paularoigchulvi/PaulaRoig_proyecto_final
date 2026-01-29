import { useState } from "react";
import './Home.css';
import { ProductGrid } from "../components/ProductGrid";
import Switch from "../components/Switch";


function Home() {
  const [view, setView] = useState("grid"); // "grid" | "column"

  return (
    <main>
      <Switch view={view} setView={setView} />
      <ProductGrid view={view} />
    </main>
  );
}

export default Home;
