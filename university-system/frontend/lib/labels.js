export const ROLE_MN = { admin: "Админ", teacher: "Багш", student: "Оюутан" };

export const FIELD_MN = {
  code: "Код", name: "Нэр", credits: "Кредит", firstName: "Нэр", lastName: "Овог",
  email: "И-мэйл", departmentId: "Тэнхим", teacherId: "Багш", roomId: "Өрөө",
  building: "Барилга", capacity: "Багтаамж"
};

const EXACT = {
  "Authentication required": "Нэвтрэх шаардлагатай (401). Дахин нэвтэрнэ үү.",
  "Invalid or expired token": "Token хүчингүй эсвэл хугацаа дууссан (401). Дахин нэвтэрнэ үү.",
  "Permission denied": "Танд энэ үйлдлийг хийх эрх байхгүй (403).",
  "Invalid username or password": "Нэвтрэх нэр эсвэл нууц үг буруу байна.",
  "Username already exists": "Энэ нэвтрэх нэр аль хэдийн бүртгэгдсэн байна.",
  "username and password are required": "Нэвтрэх нэр болон нууц үгээ оруулна уу.",
  "password must be at least 6 characters": "Нууц үг хамгийн багадаа 6 тэмдэгттэй байх ёстой.",
  "Route not found": "Хүссэн хаяг олдсонгүй.",
  "Internal server error": "Серверийн дотоод алдаа гарлаа."
};
const ENTITY = { Student: "Оюутан", Course: "Хичээл", Department: "Тэнхим", Teacher: "Багш", Room: "Өрөө" };

export function translateMessage(msg) {
  if (msg.startsWith("Route not found")) return "Хүссэн хаяг олдсонгүй (404).";
  if (msg === "Invalid JSON body") return "JSON буруу бичигдсэн байна (400).";
  let m;
  if ((m = msg.match(/^(\w+) not found$/))) return `${ENTITY[m[1]] || m[1]} олдсонгүй (404).`;
  if ((m = msg.match(/^(\w+) is required$/))) return `"${FIELD_MN[m[1]] || m[1]}" талбарыг заавал бөглөнө үү (400).`;
  if ((m = msg.match(/^(\w+) must be a valid number$/))) return `"${FIELD_MN[m[1]] || m[1]}" зөв тоо байх ёстой (400).`;
  if ((m = msg.match(/^(\w+) does not exist$/))) return `"${FIELD_MN[m[1]] || m[1]}"-ээр заасан бичлэг олдсонгүй (400).`;
  return msg;
}