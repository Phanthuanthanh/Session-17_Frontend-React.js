import { useState } from "react";

export default function B2() {
  const [product] = useState({
    id: "123",
    name: "iPhone ",
    price: 28000000,
    quantity: 77,
  });

  return (
    <div >
        <h3>Thông tin sản phẩm</h3>
        <p>ID: {product.id}</p>
        <p>Tên: {product.name}</p>
        <p>Giá: {product.price.toLocaleString()} VND</p>
        <p>Số lượng: {product.quantity}</p>
    </div>
  );
}
