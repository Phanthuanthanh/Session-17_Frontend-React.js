import { useState } from "react";

export default function CounText() {
  const [text, setText] = useState("");
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Nhập"
      />
      <p>
        Tổng số ký tự: <b>{text.length}</b>
      </p>
    </div>
  );
}
