// 4-seat (forward-facing) differences, applied over the shared spec data in specs.js.
// Source: VELOX Non-Lift Thai spec sheet, "4 ที่นั่ง (หันหน้า)" column and the accessories sheet.
(function () {
  function find(group, label) {
    var g = window.CONTENT.specs.filter(function (s) { return s.g[1] === group; })[0];
    return g.rows.filter(function (x) { return x[0][1] === label; })[0];
  }
  find("Cabin", "Seating")[1] = ["4 ที่นั่งหันหน้า", "4 forward-facing seats"];
  // No 2-in-1 rear folding seat on this model; the golf-bag rack is standard instead.
  var rear = find("Cabin", "2-in-1 rear folding seat");
  rear[0] = ["ที่วางถุงกอล์ฟ", "Golf-bag rack"];
  rear[1] = ["มีเป็นมาตรฐาน", "Standard"];
  // The sheet gives a wheel size, but the photos show other wheels and tyres, so it is left to the quotation.
  find("Wheels & tyres", "Wheels & tyres")[1] = ["ล้ออัลลอยอะลูมิเนียมพร้อมยางถนน (Road Tire) — ขนาดล้อ: ยืนยันในใบเสนอราคา", "Aluminium alloy wheels with road tyres (wheel size: confirmed in quotation)"];
  window.CONTENT.accessories = [
    [["สีด้าน (Matt)", "Matt colour"], null],
    [["สีเมทัลลิก (Metallic)", "Metallic colour"], null],
    [["คูลเลอร์", "Cooler"], null],
    [["ชุดล้างลูกกอล์ฟ", "Ball washer"], null],
    [["ขวดทราย 2 ใบ", "2 sand bottles"], null],
    [["ซับวูฟเฟอร์", "Subwoofer"], null],
    [["ไฟ Ambient LED", "Ambient LED lighting"], null],
    [["ลำโพงเพิ่มเติม", "Additional speakers"], null],
    [["Soundbar", "Soundbar"], null],
    [["ไฟส่องป้ายทะเบียน", "Licence-plate light"], null],
    [["ผ้าคลุมถุงกอล์ฟ", "Golf-bag cover"], null],
    [["ชุดที่วางถุงกอล์ฟ 4 ใบ", "4-bag holder set"], null],
    [["ม่านกันฝนแบบใส", "See-through rain curtain"], ["อยู่ระหว่างยืนยันรายละเอียดและราคา", "Details and price being confirmed"]],
  ];
})();
