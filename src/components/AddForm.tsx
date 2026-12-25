// ฟอร์มเพิ่มอุปกรณ์
//
// CP3
//   - เขียน interface AddFormProps ที่มี onAdd: (name: string) => boolean
//   - useState เก็บชื่อที่กำลังพิมพ์
//   - <input> ใส่ทั้ง value และ onChange
//   - <form onSubmit={...}> เรียก e.preventDefault() ก่อน แล้วเรียก onAdd(name)
//     ได้ true (เพิ่มสำเร็จ) จึงล้างช่อง
//   - ปุ่มส่งฟอร์มชื่อ "เพิ่ม"


import { useState } from "react";

// กำหนด Props ที่รับจาก App
interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  // เก็บข้อความที่กำลังพิมพ์
  const [name, setName] = useState("");

  // จัดการเมื่อกดปุ่มเพิ่ม
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const success = onAdd(name);

    // ล้างช่องเมื่อเพิ่มสำเร็จเท่านั้น
    if (success) {
      setName("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่ออุปกรณ์"
      />

      <button type="submit">เพิ่ม</button>
    </form>
  );
}
