/*
  แก้ข้อมูลเพื่อนได้จากไฟล์นี้
  category ใช้ได้: gaming, creative, dev
  รูปให้ใส่ไว้ในโฟลเดอร์ images/ เช่น images/friend-01.svg
*/
window.FRIENDS_CONFIG = {
  siteName: "Kurozen — Friends",
  friends: [
    {
      name: "Friend One",
      handle: "@friendone",
      category: "gaming",
      image: "images/friend-01.svg",
      description: "เพื่อนสายเกมที่พร้อมสร้างเรื่องสนุก ๆ ด้วยกัน ไม่ว่าจะเล่นเกมใหม่หรือกลับไปเกมเดิมที่ชอบ",
      tags: ["Gaming", "Good vibes"],
      accent: "blue"
    },
    {
      name: "Friend Two",
      handle: "@friendtwo",
      category: "creative",
      image: "images/friend-02.svg",
      description: "สายครีเอทีฟที่มีไอเดียอยู่เสมอ ชอบลองสิ่งใหม่ ๆ และทำให้โปรเจกต์ธรรมดาดูน่าสนใจขึ้น",
      tags: ["Creative", "Ideas"],
      accent: "violet"
    },
    {
      name: "Friend Three",
      handle: "@friendthree",
      category: "dev",
      image: "images/friend-03.svg",
      description: "เพื่อนสายโค้ดที่ชอบทดลองเครื่องมือใหม่ ๆ และช่วยกันเปลี่ยนไอเดียให้กลายเป็นของจริง",
      tags: ["Developer", "Code"],
      accent: "mint"
    }
  ]
};
