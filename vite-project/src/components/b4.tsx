import { useState } from "react";

export default function Toggle() {
  const [isVisible, setIsVisible] = useState(true);
  const toggleTitle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
        {isVisible && <h1>Phan Thuận Thành</h1>}
      <button onClick={toggleTitle}> {isVisible ? "Ẩn" : "Hiện"} </button>
    </div>
  );
}
