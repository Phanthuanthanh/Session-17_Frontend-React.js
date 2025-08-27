import { useState } from "react";

export default function B1() {
  const [name] = useState("Phan Thuận Thành");
  return (
    <div>
      <h1>Họ và tên: {name}</h1>
    </div>
  );
}
