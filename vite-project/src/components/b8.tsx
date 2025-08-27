import { useState } from "react";
export default function Checkbox() {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (event.target.checked) {
      setSelectedValues([...selectedValues, value]);
    } else {
      setSelectedValues(selectedValues.filter((item) => item !== value));
    }
  };

  return (
    <div>
      <h2>Chọn sở thích của bạn:</h2>
      <label>
        <input
          type="checkbox"
          value="Đọc sách"
          onChange={handleChange}
          checked={selectedValues.includes("Đọc sách")}
        />
        Đọc sách
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          value="Chơi game"
          onChange={handleChange}
          checked={selectedValues.includes("Chơi game")}
        />
        Nghe nhạc
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          value="Chơi thể thao"
          onChange={handleChange}
          checked={selectedValues.includes("Chơi thể thao")}
        />
        Chơi thể thao
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          value="Du lịch"
          onChange={handleChange}
          checked={selectedValues.includes("Du lịch")}
        />
        Du lịch
      </label>
      <br />

        <label>
        <input
          type="checkbox"
          value="Ăn uống"
          onChange={handleChange}
          checked={selectedValues.includes("Ăn uống")}
        />
        Du lịch
      </label>
      <br />

      <h3>Bạn đã chọn:</h3>
      <ul>
        {selectedValues.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
