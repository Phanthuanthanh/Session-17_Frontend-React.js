import { useState } from "react";

export default function Select() {
  const [selected, setSelected] = useState("");
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelected(event.target.value);
  };

  return (
    <div>
      <h2>Tỉnh thành:</h2>
      <select onChange={handleChange}>
        <option value={selected}>Chọn tỉnh thành</option>
        <option>Quảng Bình</option>
        <option>Hà Tĩnh</option>
        <option>Nghệ An</option>
        <option>Quảng Trị</option>
      </select>

      {selected && (
        <p>Bạn đã chọn: {selected}</p>
      )}
    </div>
  );
}
