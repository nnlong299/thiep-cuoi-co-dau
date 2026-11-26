// ====== CẤU HÌNH — chỉnh ở đây ======
window.WEDDING = {
  // Ngày giờ lễ (giờ Việt Nam)
  dateISO: "2026-12-19T10:00:00+07:00",
  title: "Lễ Vu Quy Ngọc Hân & Nhật Long",
  location: "Tại nhà",
  lat: 10.356774,
  lng: 106.420428,

  // Nhạc nền: ID video YouTube (từ https://youtu.be/AWKUF7xhuIw)
  youtubeId: "AWKUF7xhuIw",

  // Dán URL Web App của Google Apps Script vào đây (xem README.md)
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbx_gdhFteSRLYy27i1ILjWrFtG28rj5rUIEJhbRht0dgnBaqRiEfxkH8-qKsycTh3Ad/exec",

  // Theme mặc định: "sage" | "forest" | "mint"
  defaultTheme: "sage",

  // Ảnh: couple.jpg = ảnh trong khung vòm; gallery = album.
  cover: "images/couple.jpg",
  // Thứ tự quyết định bố cục. Ảnh trong galleryWide chiếm 2 ô (dùng cho ảnh ngang).
  // Tổng số ô = số ảnh + số ảnh wide phải chia hết cho 3 thì hàng cuối mới kín.
  gallery: [
    "images/p02.jpg", "images/p01.jpg", "images/p06.jpg", "images/p03.jpg", "images/p05.jpg",
    "images/p07.jpg", "images/p08.jpg", "images/p09.jpg", "images/p10.jpg", "images/p11.jpg"
  ],
  galleryWide: ["images/p02.jpg", "images/p06.jpg"]
};
