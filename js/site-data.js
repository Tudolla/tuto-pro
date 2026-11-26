/*
 * Chỉnh sửa nội dung website tại đây.
 * Để thêm app mới: copy một object trong mảng `apps`, đổi nội dung và màu sắc.
 */
window.portfolioData = {
  profile: {
    name: "Tu Nguyen",
    initials: "TV",
    email: "eduino.info@gmail.com",
    intro:
      "Tôi xây dựng những ứng dụng mobile hữu ích, có thiết kế tinh gọn và trải nghiệm mượt mà — từ ý tưởng đầu tiên đến sản phẩm hoàn thiện.",
    about:
      "Từ một ý tưởng ban đầu đến sản phẩm hoàn thiện, tôi quan tâm đến cả logic bên trong lẫn cảm giác người dùng nhận được ở từng thao tác. Mục tiêu của tôi là tạo ra những sản phẩm dễ dùng, đáng tin cậy và có thể phát triển bền vững.",
    socials: [
      { label: "GitHub", shortLabel: "GH", url: "https://github.com/your-username" },
      { label: "LinkedIn", shortLabel: "IN", url: "https://linkedin.com/in/your-username" },
    ],
  },

  apps: [
    {
      name: "Học tốt THPT",
      description:
        "Mô tả ngắn về vấn đề ứng dụng giải quyết và giá trị nổi bật mà sản phẩm mang đến cho người dùng.",
      status: "Đang trên Store",
      statusColor: "#34b987",
      tags: ["Flutter", "iOS & Android", "Coming soon"],
      icon: "spark",
      iconImage: "assets/app2.png",
      accent: "#655cf6",
      background: "#eceaff",
      screenBackground: "#f7f6ff",
      storeUrl: "https://play.google.com/store/apps/details?id=com.eduino.study.hha",
      screenshots: [
        { src: "assets/a1.png", alt: "Màn hình Học tốt THPT 1" },
        { src: "assets/a2.png", alt: "Màn hình Học tốt THPT 2" },
        { src: "assets/a3.png", alt: "Màn hình Học tốt THPT 3" },
        { src: "assets/a4.png", alt: "Màn hình Học tốt THPT 4" },
      ],
    },
    {
      name: "Sức khỏe",
      description:
        "Một sản phẩm mobile được xây dựng với trải nghiệm đơn giản, tốc độ nhanh và sự chỉn chu trong từng chi tiết.",
      status: "Đang trên Store",
      statusColor: "#34b987",
      tags: ["Mobile", "Productivity", "Beta"],
      icon: "layers",
      iconImage: "assets/app3.png",
      accent: "#18a5bd",
      background: "#e4f5f7",
      screenBackground: "#f1fbfc",
      storeUrl: "https://play.google.com/store/apps/details?id=com.eduino.health.firstaid",
      screenshots: [
        { src: "assets/h1.jpg", alt: "Màn hình Sức khỏe 1" },
        { src: "assets/h2.jpg", alt: "Màn hình Sức khỏe 2" },
        { src: "assets/h3.jpg", alt: "Màn hình Sức khỏe 3" },
        { src: "assets/h4.jpg", alt: "Màn hình Sức khỏe 4" },
      ],
    },
    {
      name: "Học tiếng Nhật",
      description:
        "Ứng dụng học tiếng Nhật từ bảng chữ cái đến ngữ pháp N5–N1, kết hợp luyện đọc, ôn tập và khám phá văn hóa Nhật Bản.",
      status: "Đang trên Store",
      statusColor: "#34b987",
      tags: ["Flutter", "iOS & Android", "In progress"],
      icon: "orbit",
      iconImage: "assets/app1.png",
      accent: "#74c76b",
      background: "#edf7df",
      screenBackground: "#f8fcf3",
      storeUrl: "https://play.google.com/store/apps/details?id=com.eduino.japan",
      screenshots: [
        { src: "assets/j1.png", alt: "Màn hình luyện đọc tiếng Nhật" },
        { src: "assets/j2.png", alt: "Màn hình cá nhân hóa việc học" },
        { src: "assets/j3.png", alt: "Màn hình khám phá văn hóa Nhật Bản" },
        { src: "assets/j4.png", alt: "Màn hình ngữ pháp tiếng Nhật từ N5 đến N1" },
        { src: "assets/j5.png", alt: "Màn hình học bảng chữ cái tiếng Nhật" },
      ],
    },
    {
      name: "Sinh viên Gen Z - EDO UNI",
      description:
        "Ứng dụng đồng hành cùng sinh viên Gen Z trong học tập và cuộc sống hằng ngày.",
      status: "Đang trên Store",
      statusColor: "#34b987",
      tags: ["Flutter", "Android", "Sinh viên"],
      icon: "spark",
      iconImage: "assets/app4.jpeg",
      accent: "#0b4aa2",
      background: "#e8f0fc",
      screenBackground: "#f5f8ff",
      storeUrl: "https://play.google.com/store/apps/details?id=com.eduino.university",
      screenshots: [],
    },
    {
      name: "Ngày xưa ơi - EDO Time",
      description:
        "Không gian lưu giữ hình ảnh, khám phá những câu chuyện và ký ức về Việt Nam xưa.",
      status: "Đang trên Store",
      statusColor: "#34b987",
      tags: ["Flutter", "Android", "Ký ức"],
      icon: "layers",
      iconImage: "assets/app5.png",
      accent: "#567347",
      background: "#edf2e8",
      screenBackground: "#f7faf4",
      storeUrl: "https://play.google.com/store/apps/details?id=com.eduino.timevn",
      screenshots: [],
    },
    {
      name: "Gia đình là số 1",
      description:
        "Không gian để cả nhà trò chuyện, đặt nhắc nhở và theo dõi chi tiêu chung.",
      status: "Android",
      statusColor: "#34b987",
      tags: ["Flutter", "Gia đình"],
      icon: "layers",
      accent: "#915333",
      background: "#f3e8d9",
      screenBackground: "#fbf7ef",
      storeUrl: "https://play.google.com/store/apps/details?id=com.eduino.my.family",
      screenshots: [
        { src: "assets/f1.jpg", alt: "Tạo nhắc nhở cho gia đình" },
        { src: "assets/f2.jpg", alt: "Theo dõi chi tiêu gia đình" },
        { src: "assets/f3.jpg", alt: "Màn hình đăng nhập" },
        { src: "assets/f4.jpg", alt: "Trang chủ và tiện ích gia đình" },
      ],
    },
  ],
};
