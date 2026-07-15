# LIMIT QUEST: พิชิตดินแดนลิมิต

เว็บเกมการศึกษาสำหรับฝึกโจทย์ลิมิตระดับมัธยมศึกษาตอนปลาย สร้างด้วย HTML, CSS และ JavaScript แบบ Vanilla ข้อมูลทั้งหมดเก็บใน `localStorage`

## วิธีเปิด

1. เปิดโฟลเดอร์ `limit-quest` ด้วย VS Code แล้วเลือก **Open with Live Server** ที่ `index.html` หรือ
2. เปิดไฟล์ `index.html` โดยตรงในเบราว์เซอร์ (ต้องเชื่อมต่ออินเทอร์เน็ตครั้งแรกเพื่อโหลด KaTeX และฟอนต์)

แนะนำ Live Server เพื่อให้พฤติกรรมเหมือนเว็บจริงมากที่สุด

## โครงสร้าง

- `index.html` — จุดเริ่มต้นและโหลดไฟล์ทั้งหมด
- `css/style.css` — ธีม คอมโพเนนต์ และ animation
- `css/responsive.css` — การปรับ layout สำหรับแท็บเล็ตและมือถือ
- `js/questions.js` — คลังโจทย์ 60 ข้อ ข้อมูลด่าน และตัวตรวจสอบความถูกต้องขั้นต้น
- `js/storage.js` — ชื่อผู้เล่น ความคืบหน้า ดาว และสถิติใน localStorage
- `js/audio.js` — เสียงสั้นด้วย Web Audio API
- `js/ui.js` — ตัวช่วย render สมการ modal และข้อความแจ้งเตือน
- `js/game.js` — สุ่มโจทย์ ตัวเลือก เวลา หัวใจ คะแนน Combo คำใบ้ และจบรอบ
- `js/app.js` — การนำทาง หน้าหลัก เลือกด่าน ฝึก สรุป เฉลย และสถิติ

## การเพิ่มโจทย์

แก้ไฟล์ `js/questions.js` และเพิ่มข้อมูลผ่าน `add(stage, category, difficulty, question, choices, answer, hint, explanation)` โดย `answer` เป็น index เริ่มจาก 0 ระบบจะสลับตัวเลือกพร้อมรักษาคำตอบที่ถูกต้องให้อัตโนมัติ

หมวดที่รองรับ: `direct`, `factorization`, `conjugate`, `infinity`, `one-sided`, `piecewise`
