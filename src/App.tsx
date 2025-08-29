import { useState } from "react";
import "./App.css";
import { Button } from "./components/ui/button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <Button onClick={() => setCount((count) => count + 1)}>
          Hey there Fluid {count}
        </Button>
      </div>
    </>
  );
}

export default App;
