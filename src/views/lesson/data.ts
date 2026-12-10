import f1 from "../../assets/images/avatars/f1.jpg";
import f2 from "../../assets/images/avatars/f2.jpg";
import f3 from "../../assets/images/avatars/f3.jpg";
import f4 from "../../assets/images/avatars/f4.jpg";
import m2 from "../../assets/images/avatars/m2.jpg";
import m3 from "../../assets/images/avatars/m3.jpg";
import m4 from "../../assets/images/avatars/m4.jpg";

export type Category = "Design" | "Development" | "Data" | "Cloud" | "Security";

export interface MyCourse {
  id: string;
  name: string;
  image: string;
  category: Category;
  instructor: string;
  avatar: string;
  done: number;
  total: number;
  nextLesson: string;
  minutesLeft: number;
}

export interface ShopCourse {
  id: string;
  name: string;
  image: string;
  category: Category;
  instructor: string;
  lessons: number;
  duration: string;
  rating: number;
  students: number;
  price: number;
  isNew?: boolean;
}

const img = (id: string, w = 640, h = 400) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop`;
export const heroImg = (src: string) => src.replace("w=640&h=400", "w=1600&h=900");

export const myCourses: MyCourse[] = [
  { id: "1", name: "UI Design Fundamentals", image: img("1561070791-2526d30994b5"), category: "Design", instructor: "Sarah Johnson", avatar: f4, done: 16, total: 24, nextLesson: "Spacing and rhythm", minutesLeft: 18 },
  { id: "2", name: "Advanced React Patterns", image: img("1555066931-4365d14bab8c"), category: "Development", instructor: "Mike Chen", avatar: m2, done: 13, total: 32, nextLesson: "Compound components", minutesLeft: 24 },
  { id: "4", name: "Data Visualization with D3", image: img("1551288049-bebda4e38f71"), category: "Data", instructor: "Priya Patel", avatar: f2, done: 16, total: 20, nextLesson: "Animated transitions", minutesLeft: 9 },
  { id: "3", name: "Node.js Masterclass", image: img("1518432031352-d6fc5c10da5a"), category: "Development", instructor: "Alex Rivera", avatar: m3, done: 8, total: 28, nextLesson: "Streams and buffers", minutesLeft: 31 },
  { id: "6", name: "Cloud Computing Basics", image: img("1558494949-ef010cbdcc31"), category: "Cloud", instructor: "Emma Wilson", avatar: f1, done: 15, total: 28, nextLesson: "Load balancers", minutesLeft: 22 },
  { id: "5", name: "Machine Learning Intro", image: img("1526374965328-7f61d4dc18c5"), category: "Data", instructor: "David Kim", avatar: m4, done: 5, total: 36, nextLesson: "Linear regression", minutesLeft: 40 },
  { id: "8", name: "DevOps for Beginners", image: img("1504639725590-34d0984388bd"), category: "Cloud", instructor: "Sofia Garcia", avatar: f3, done: 30, total: 30, nextLesson: "Course complete", minutesLeft: 0 },
  { id: "10", name: "Web Security Basics", image: img("1460925895917-afdab827c52f"), category: "Security", instructor: "Chris Anderson", avatar: m2, done: 18, total: 18, nextLesson: "Course complete", minutesLeft: 0 },
];

export const shopCourses: ShopCourse[] = [
  { id: "n1", name: "TypeScript Deep Dive", image: img("1517694712202-14dd9538aa97"), category: "Development", instructor: "Rachel Green", lessons: 28, duration: "16h 20m", rating: 4.9, students: 1450, price: 44.99, isNew: true },
  { id: "n2", name: "Mobile App Design", image: img("1551650975-87deedd944c3"), category: "Design", instructor: "Nina Patel", lessons: 26, duration: "14h 45m", rating: 4.8, students: 5600, price: 34.99, isNew: true },
  { id: "n3", name: "Kubernetes in Action", image: img("1550439062-609e1531270e"), category: "Cloud", instructor: "John Miller", lessons: 32, duration: "19h 30m", rating: 4.8, students: 780, price: 49.99, isNew: true },
  { id: "n4", name: "API Design Patterns", image: img("1516321318423-f06f85e504b3"), category: "Development", instructor: "Mark Thompson", lessons: 22, duration: "12h 30m", rating: 4.6, students: 720, price: 29.99 },
  { id: "n5", name: "Python for Data Science", image: img("1517180102446-f3ece451e9d8"), category: "Data", instructor: "Lisa Wang", lessons: 42, duration: "25h 30m", rating: 4.9, students: 8500, price: 59.99 },
  { id: "n6", name: "Cybersecurity Fundamentals", image: img("1563986768609-322da13575f3"), category: "Security", instructor: "Ryan Brooks", lessons: 35, duration: "20h 30m", rating: 4.9, students: 6800, price: 54.99 },
  { id: "n7", name: "Rust Programming", image: img("1542831371-29b0f74f9713"), category: "Development", instructor: "Tom Harris", lessons: 40, duration: "24h 45m", rating: 4.7, students: 560, price: 59.99, isNew: true },
  { id: "n8", name: "Design Systems at Scale", image: img("1586717791821-3f44a563fa4c"), category: "Design", instructor: "Maya Lin", lessons: 24, duration: "13h 10m", rating: 4.9, students: 3100, price: 44.99 },
  { id: "n9", name: "AWS Solutions Architect", image: img("1451187580459-43490279c0fa"), category: "Cloud", instructor: "Daniel Ortiz", lessons: 45, duration: "28h 00m", rating: 4.8, students: 11200, price: 69.99 },
  { id: "n10", name: "SQL for Analysts", image: img("1544383835-bda2bc66a55d"), category: "Data", instructor: "Hannah Brooks", lessons: 20, duration: "10h 40m", rating: 4.7, students: 4300, price: 24.99, isNew: true },
  { id: "n11", name: "Ethical Hacking Lab", image: img("1555949963-ff9fe0c870eb"), category: "Security", instructor: "Omar Hassan", lessons: 30, duration: "18h 00m", rating: 4.8, students: 2900, price: 49.99 },
  { id: "n12", name: "Motion Design for UI", image: img("1558655146-9f40138edfeb"), category: "Design", instructor: "Lea Martin", lessons: 18, duration: "9h 20m", rating: 4.9, students: 2200, price: 39.99, isNew: true },
];

export const CATEGORIES: ("All" | Category)[] = ["All", "Design", "Development", "Data", "Cloud", "Security"];
