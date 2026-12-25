// อุปกรณ์หนึ่งแถว
//
// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
//
// CP2
//   - รับ onBorrow, onReturn, onRemove ชนิด (id: number) => void
//   - ปุ่มเรียกฟังก์ชันที่รับมา เช่น onClick={() => onBorrow(item.id)}


import type { Equipment } from "../types";
import "./EquipmentRow.css";

// รับข้อมูลอุปกรณ์หนึ่งชิ้น
interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const isAvailable = item.status === "available";

  return (
    <li className={isAvailable ? "row free" : "row busy"}>
      <span>
        {item.name} ·{" "}
        {isAvailable ? "ว่าง" : `${item.borrowedBy ?? "ไม่ระบุผู้ยืม"}ยืม`}
      </span>

      <button type="button">
        {isAvailable ? "ยืม" : "คืน"}
      </button>

      <button type="button">
        ลบ
      </button>
    </li>
  );
}
