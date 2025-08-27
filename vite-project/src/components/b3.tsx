import { useState } from "react";

export default function ChangeColor() {
  const [color, setColor] = useState("black");

  const handleChangeColor = () => {
    setColor(color === "black" ? "pink" : "black");
  };

  return (
    <div>
      <h1 style={{ color: color }}>Phan Thuận Thành</h1>
      <button onClick={handleChangeColor}>Đổi màu chữ</button>
    </div>
  );
}
