export type Lang = "en" | "vi";

export type Strings = {
  home: string;
  about: string;
  skills: string;
  experience: string;
  projects: string;
  contact: string;
  downloadCv: string;
  browseProjects: string;
  aboutTitle: string;
  skillsTitle: string;
  experienceTitle: string;
  projectsTitle: string;
  certificatesTitle: string;
  communityTitle: string;
  contactTitle: string;
  personalProjects: string;
  workProjects: string;
  allProjects: string;
  contactMe: string;
  getInTouch: string;
  feelFree: string;
  yourName: string;
  yourEmail: string;
  yourMessage: string;
  send: string;
  madeBy: string;
  rights: string;
  hello: string;
  heroIntro1: string;
  heroIntro2: string;
  readMore: string;
  showLess: string;
  contactEmailOpened: string;
  contactError: string;
  switchLanguage: string;
  playMusic: string;
  pauseMusic: string;
};

const en: Strings = {
  home: "Home",
  about: "About",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  contact: "Contact",
  downloadCv: "Download CV",
  browseProjects: "Browse Projects",
  aboutTitle: "About",
  skillsTitle: "Skills",
  experienceTitle: "Work Experience",
  projectsTitle: "Projects",
  certificatesTitle: "Certificates",
  communityTitle: "Community Activities",
  contactTitle: "Contact",
  personalProjects: "Personal Projects",
  workProjects: "Work/Client Projects",
  allProjects: "All Projects",
  contactMe: "Contact Me",
  getInTouch: "Get in touch",
  feelFree: "Feel free to get in touch",
  yourName: "Your name",
  yourEmail: "Your email",
  yourMessage: "Type your message",
  send: "Send",
  madeBy: "Made by",
  rights: "All rights reserved.",
  hello: "Hi there! I'm",
  heroIntro1: "I am a Junior Software Engineer and a Flutter Developer.",
  heroIntro2:
    "I build production-ready Android and iOS applications with Flutter, Firebase, REST APIs and AI-powered features.",
  readMore: "Read more",
  showLess: "Show less",
  contactEmailOpened:
    "Your email app should open with a prefilled message. Review it and press Send.",
  contactError: "Please fill in all fields.",
  switchLanguage: "Switch language",
  playMusic: "Play music",
  pauseMusic: "Pause music",
};

const vi: Strings = {
  home: "Trang chủ",
  about: "Giới thiệu",
  skills: "Kỹ năng",
  experience: "Kinh nghiệm",
  projects: "Dự án",
  contact: "Liên hệ",
  downloadCv: "Tải CV",
  browseProjects: "Xem dự án",
  aboutTitle: "Giới thiệu",
  skillsTitle: "Kỹ năng",
  experienceTitle: "Kinh nghiệm làm việc",
  projectsTitle: "Dự án",
  certificatesTitle: "Chứng chỉ",
  communityTitle: "Hoạt động cộng đồng",
  contactTitle: "Liên hệ",
  personalProjects: "Dự án cá nhân",
  workProjects: "Dự án công việc/khách hàng",
  allProjects: "Tất cả dự án",
  contactMe: "Liên hệ tôi",
  getInTouch: "Kết nối",
  feelFree: "Đừng ngần ngại liên hệ nhé",
  yourName: "Tên của bạn",
  yourEmail: "Email của bạn",
  yourMessage: "Nhập tin nhắn",
  send: "Gửi",
  madeBy: "Được làm bởi",
  rights: "Đã đăng ký bản quyền.",
  hello: "Xin chào! Tôi là",
  heroIntro1: "Tôi là Lập trình viên phần mềm và Lập trình viên Flutter.",
  heroIntro2:
    "Tôi xây dựng ứng dụng Android và iOS sẵn sàng triển khai bằng Flutter, Firebase, REST API và các tính năng AI.",
  readMore: "Đọc thêm",
  showLess: "Thu gọn",
  contactEmailOpened:
    "Ứng dụng email sẽ mở với tin nhắn đã điền sẵn. Vui lòng kiểm tra và nhấn Gửi.",
  contactError: "Vui lòng điền vào tất cả các trường.",
  switchLanguage: "Chuyển ngôn ngữ",
  playMusic: "Phát nhạc",
  pauseMusic: "Tạm dừng nhạc",
};

export const strings: Record<Lang, Strings> = { en, vi };
