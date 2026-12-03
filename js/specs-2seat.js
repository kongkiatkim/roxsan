// 2-seat: loaded after specs.js and specs-forward.js. Source: VELOX spec sheet, "2 ที่นั่ง" column.
(function () {
  var find = window.CONTENT.find;
  find("Cabin", "Seating")[1] = ["2 ที่นั่งด้านหน้า", "2 front seats"];
  // The 2-seat roof is injection moulded and painted on the outside only (the others are blister, painted both sides).
  find("Body & exterior", "Roof")[1] = ["หลังคาฉีดขึ้นรูป พ่นสีด้านนอก พร้อมมือจับหลังคา", "Injection-moulded roof painted on the outside, with roof grab handles"];
})();
