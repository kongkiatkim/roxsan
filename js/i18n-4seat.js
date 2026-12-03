// Strings that differ on the 4-seat page. Loaded after i18n.js and merged over it.
// Must stay valid JSON after the "window.I18N_OVERRIDE = " prefix (tools/check_site.py parses it).
window.I18N_OVERRIDE = {
  "th": {
    "meta.title": "ROXSAN 4 ที่นั่ง | รถกอล์ฟไฟฟ้า 4 ที่นั่ง สำหรับรีสอร์ทและสนามกอล์ฟ",
    "meta.desc": "ROXSAN by RMA รถกอล์ฟไฟฟ้า 4 ที่นั่งหันหน้า พร้อมที่วางถุงกอล์ฟมาตรฐาน หน้าจอ 10.9 นิ้ว เบรกดิสก์ไฮดรอลิก 4 ล้อ รับประกันแบตเตอรี่ 5 ปี (แบตเตอรี่ VELOX) สอบถามราคาสำหรับรีสอร์ท โรงแรม และสนามกอล์ฟ",
    "hero.eyebrow": "รถกอล์ฟไฟฟ้า 4 ที่นั่ง",
    "hero.title": "4 ที่นั่งหันหน้า พร้อมที่วางถุงกอล์ฟ",
    "hero.sub": "ROXSAN 4 ที่นั่ง ที่นั่งหันหน้าทั้ง 4 ที่นั่ง พร้อมที่วางถุงกอล์ฟด้านหลังเป็นมาตรฐาน หน้าจอ 10.9 นิ้วและระบบเสียง สำหรับรีสอร์ท โรงแรม และสนามกอล์ฟ",
    "hero.imgalt": "รถกอล์ฟไฟฟ้า ROXSAN 4 ที่นั่ง สีขาว มองจากด้านหน้า",
    "facts.seats.v": "4",
    "facts.seats.l": "ที่นั่งหันหน้า รวม 4 ที่นั่ง",
    "gallery.1.alt": "ROXSAN 4 ที่นั่ง สีขาว มองจากด้านหน้า เห็นที่นั่ง 2 แถว",
    "gallery.2.alt": "ท้ายรถ ROXSAN 4 ที่นั่ง เห็นที่วางถุงกอล์ฟด้านหลัง",
    "gallery.note": "ภาพประกอบเพื่อการนำเสนอ รถในภาพอาจติดตั้งล้อและยางต่างจากสเปคมาตรฐาน รายละเอียดจริงอ้างอิงตามใบเสนอราคา",
    "why.title": "ทำไมเลือก ROXSAN 4 ที่นั่ง",
    "why.1.d": "ที่นั่งหันหน้ารวม 4 ที่นั่ง พร้อมจอ LCD 10.9 นิ้ว Wireless CarPlay, Bluetooth, ลำโพงกันน้ำ และที่ชาร์จมือถือไร้สาย",
    "why.4.t": "ที่วางถุงกอล์ฟมาตรฐาน",
    "why.4.d": "มีที่วางถุงกอล์ฟด้านหลังเป็นมาตรฐาน และรองรับอุปกรณ์เสริมสำหรับสนามกอล์ฟ เช่น คูลเลอร์ ชุดล้างลูกกอล์ฟ ขวดทราย 2 ใบ และชุดที่วางถุงกอล์ฟ 4 ใบ",
    "specs.title": "สเปค ROXSAN 4 ที่นั่ง",
    "acc.sub": "รายการที่รองรับสำหรับรุ่น 4 ที่นั่ง ราคาโปรดสอบถามฝ่ายขาย",
    "form.msg": "สนใจ ROXSAN 4 ที่นั่ง"
  },
  "en": {
    "meta.title": "ROXSAN 4-seat | Electric Golf Cart for Resorts and Golf Courses",
    "meta.desc": "ROXSAN by RMA 4-seat electric golf cart: 4 forward-facing seats, standard golf-bag rack, 10.9-inch screen, 4-wheel hydraulic disc brakes, 5-year battery warranty (VELOX battery). Request a quote for resorts, hotels and golf courses.",
    "hero.eyebrow": "4-seat electric golf cart",
    "hero.title": "4 forward-facing seats and a golf-bag rack",
    "hero.sub": "The ROXSAN 4-seat has 4 forward-facing seats and a rear golf-bag rack as standard, with a 10.9-inch screen and sound system, for resorts, hotels and golf courses.",
    "hero.imgalt": "White ROXSAN 4-seat electric golf cart, seen from the front",
    "facts.seats.v": "4",
    "facts.seats.l": "forward-facing seats in total",
    "gallery.1.alt": "White ROXSAN 4-seat from the front, showing the two rows of seats",
    "gallery.2.alt": "Rear of the ROXSAN 4-seat showing the golf-bag rack",
    "gallery.note": "Images are for illustration. The cart pictured may be fitted with different wheels and tyres from the standard specification. Final details follow the quotation.",
    "why.title": "Why choose the ROXSAN 4-seat",
    "why.1.d": "4 forward-facing seats, with a 10.9-inch LCD, Wireless CarPlay, Bluetooth, waterproof speakers and a wireless phone charger.",
    "why.4.t": "Golf-bag rack as standard",
    "why.4.d": "A rear golf-bag rack comes as standard, and golf accessories are available: a cooler, ball washer, 2 sand bottles and a 4-bag holder set.",
    "specs.title": "ROXSAN 4-seat specifications",
    "acc.sub": "Items supported on the 4-seat. Ask sales for prices.",
    "form.msg": "Interested in ROXSAN 4-seat"
  }
};
(function () {
  ["th", "en"].forEach(function (l) {
    Object.keys(window.I18N_OVERRIDE[l]).forEach(function (k) { window.I18N[l][k] = window.I18N_OVERRIDE[l][k]; });
  });
})();
