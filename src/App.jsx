import React, { useState } from "react";
import AcceptPayment from "./screen/AcceptPayment";
import BuyingCredits from "./screen/BuyingCredits";

function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen items-center justify-center">
      <AcceptPayment isOpen={isOpen} setIsOpen={setIsOpen} />
      {/* <BuyingCredits /> */}
    </div>
  );
}

export default App;
