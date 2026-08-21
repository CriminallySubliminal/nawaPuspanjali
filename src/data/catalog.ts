// GENERATED ONCE by scripts/gen-catalog.ts from db-export.clean.json.
// This file is now hand-maintained — the source database no longer exists.
// To add a product: add a cover image to src/assets/covers/ and an entry below.

export interface Brand { slug: string; name: string; paper: string; description: string; }
export interface NotebookType { slug: string; name: string; description: string; }
export interface SizeSpec { slug: string; name: string; width: number; height: number; unit: string; displayOrder: number; }
export interface RulingSpec { slug: string; name: string; }
export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  type: string;
  sizes: string[];
  rulings: string[];
  mrp: number;
  description: string;
}

export const brands: Brand[] = [
  {
    "slug": "pathsala",
    "name": "Pathsala",
    "paper": "Wood Free Premium",
    "description": "Pathsala represents the pinnacle of notebook excellence, engineered for professionals and scholars who demand the finest writing experience. Crafted from premium Wood Free paper, Pathsala notebooks feature superior whiteness, exceptional ink absorption, and unparalleled durability. With an expanded page count and refined craftsmanship, Pathsala is the choice of serious note-takers, researchers, and business professionals who recognize that quality stationery elevates both productivity and presentation."
  },
  {
    "slug": "puspanjali",
    "name": "Puspanjali",
    "paper": "Maplitho (A Grade)",
    "description": "Puspanjali is our heritage brand, trusted across generations by students and professionals alike. Built on a foundation of reliability and value, Puspanjali notebooks feature authentic Indian Maplitho paper (Grade A) that balances quality with affordability. Whether for academic pursuits, professional record-keeping, or everyday documentation, Puspanjali delivers consistent performance and dependable quality—making it the preferred choice for those seeking trusted, accessible excellence."
  },
  {
    "slug": "bullet-plus",
    "name": "Bullet Plus",
    "paper": "Maplitho (Nepali)",
    "description": "Bullet Plus is reliability made accessible. Built on the principle that quality should reach every corner, Bullet Plus combines the dependable performance of Puspanjali's proven paper quality with an affordable price point that has made it the most widely distributed notebook brand across districts and retail outlets. Trusted by countless students, office workers, and everyday note-takers, Bullet Plus proves that exceptional quality need not come at a premium."
  },
  {
    "slug": "campus-ruff",
    "name": "Campus Ruff",
    "paper": "Durga Paper (Gold)",
    "description": "Campus Ruff is purpose-built for the practice-driven learner. Designed specifically for drafting, sketching, and experimental note-taking, Campus Ruff notebooks feature a practical paper grade that accommodates extensive pages at an accessible price point. Ideal for students refining their skills, professionals in exploratory phases, and anyone who prioritizes quantity and freedom in their writing practice, Campus Ruff empowers unrestricted learning and creativity without compromise to the budget."
  }
];

export const types: NotebookType[] = [
  {
    "slug": "notebook",
    "name": "Notebook",
    "description": "Academic Notebooks are purpose-designed for students navigating coursework, lectures, and scholarly pursuits. These notebooks provide a clean, organized canvas for capturing notes, concepts, and ideas with clarity and structure. Ideal for classroom use, study sessions, and academic projects, Academic Notebooks support effective learning through reliable paper quality and thoughtful layout—essential companions for educational success at every level."
  },
  {
    "slug": "spiral",
    "name": "Spiral",
    "description": "Spiral Notebooks offer versatile functionality for diverse writing and documentation needs. With their practical spiral binding, these notebooks lie flat for effortless writing and allow pages to be easily referenced or removed when needed. Perfect for both academic environments and professional settings, Spiral Notebooks adapt seamlessly to lectures, meetings, project planning, and everyday documentation—making them the flexible choice for those who value convenience and accessibility."
  },
  {
    "slug": "practical-notebook",
    "name": "Practical Notebook",
    "description": "Practical Notebooks are specialized record books designed for scientific experimentation and field observation. Featuring a durable soft cover for portability and protection, these notebooks are engineered to document experimental procedures, observations, and results with precision. Essential for laboratory work, field studies, and hands-on scientific inquiry, Practical Copies serve as reliable repositories for data collection and investigative learning."
  },
  {
    "slug": "combined-practical-notebook",
    "name": "Combined Practical Notebook",
    "description": "Combined Practical Notebooks are comprehensive record books tailored for multi-disciplinary scientific work. With robust hard cover protection and structured pages designed to accommodate various scientific fields, these notebooks provide a unified platform for recording experiments, observations, and findings across chemistry, biology, physics, and beyond. Ideal for serious science students and researchers, Combined Practical Copies offer durability and versatility for rigorous scientific documentation."
  },
  {
    "slug": "register",
    "name": "Register",
    "description": "Registers are professional record-keeping books designed for commercial enterprises and retail operations. Built for systematic documentation and organized filing, Registers serve as the backbone of business operations—tracking transactions, inventory, correspondence, and official records with clarity and permanence. Whether for shops, offices, or enterprises, Registers provide the structured accountability essential to commercial success."
  },
  {
    "slug": "day-book",
    "name": "Day Book",
    "description": "Day Books are specialized financial ledgers designed for retail stores and businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Essential for inventory management, cash reconciliation, and financial oversight, Day Books are the foundational tool for maintaining financial accuracy and operational transparency in retail environments."
  },
  {
    "slug": "ruled-paper-sheet",
    "name": "Ruled Paper Sheet",
    "description": "Ruled Paper Sheets are unbinded, practice-grade writing surfaces designed for students engaged in active learning and skill development. With their flexible, individual format, these sheets support continuous practice, revision, and experimentation without the constraints of a bound notebook. Ideal for handwriting practice, problem-solving exercises, drafting, and exploration, Ruled Paper Sheets provide an economical, accessible foundation for academic and creative practice."
  },
  {
    "slug": "sketch-book",
    "name": "Sketch Book",
    "description": "Sketch Books are creative canvases designed for artists, designers, and visual thinkers. With specially selected paper that accommodates various drawing media: pencils, charcoal, pastels, and mixed media. Sketch Books provide the ideal surface for artistic expression, ideation, and visual exploration. Whether for professional artists, design students, or hobbyists, Sketch Books inspire creativity and capture imagination with quality and versatility."
  },
  {
    "slug": "nepali-writing-copy",
    "name": "Nepali Writing Copy",
    "description": "Nepali Writing Copies are specialized notebooks designed specifically for students learning and perfecting Nepali script. With pages formatted to support proper character formation, spacing, and flow of Nepali writing, these notebooks provide a structured environment for handwriting practice and linguistic development. Essential for young learners, language students, and anyone seeking to improve their Nepali writing proficiency, Nepali Writing Copies foster both technical skill and cultural literacy in the Nepali language."
  },
  {
    "slug": "graph",
    "name": "Graph",
    "description": "Graph Notebooks are precision tools designed for students and professionals engaged in mathematics, engineering, architecture, and technical disciplines. Featuring a precise grid pattern that facilitates accurate plotting, diagramming, and spatial visualization, Graph Notebooks provide the structured framework essential for graphing functions, designing technical drawings, and executing detailed calculations. Ideal for mathematics coursework, engineering projects, scientific analysis, and professional technical work, Graph Notebooks transform complex data and concepts into clear, measurable visual representations."
  }
];

export const sizes: SizeSpec[] = [
  {
    "slug": "book-size",
    "name": "Book Size",
    "width": 180,
    "height": 242.5,
    "unit": "mm",
    "displayOrder": 1
  },
  {
    "slug": "flat",
    "name": "Flat",
    "width": 220,
    "height": 273.33,
    "unit": "mm",
    "displayOrder": 2
  },
  {
    "slug": "a4",
    "name": "A4",
    "width": 205,
    "height": 293.3,
    "unit": "mm",
    "displayOrder": 3
  },
  {
    "slug": "mini-flat",
    "name": "Mini Flat",
    "width": 205,
    "height": 250,
    "unit": "mm",
    "displayOrder": 4
  },
  {
    "slug": "medium",
    "name": "Medium",
    "width": 210,
    "height": 260,
    "unit": "mm",
    "displayOrder": 5
  },
  {
    "slug": "double-xl",
    "name": "Double XL",
    "width": 225,
    "height": 280,
    "unit": "mm",
    "displayOrder": 6
  },
  {
    "slug": "rull-paper-a4",
    "name": "Rull Paper - A4",
    "width": 210,
    "height": 300,
    "unit": "mm",
    "displayOrder": 7
  },
  {
    "slug": "spiral-p2",
    "name": "Spiral - P2",
    "width": 137.5,
    "height": 220,
    "unit": "mm",
    "displayOrder": 8
  },
  {
    "slug": "spiral-a2",
    "name": "Spiral - A2",
    "width": 137.5,
    "height": 220,
    "unit": "mm",
    "displayOrder": 9
  },
  {
    "slug": "spiral-p5-plus",
    "name": "Spiral - P5 Plus",
    "width": 148,
    "height": 215,
    "unit": "mm",
    "displayOrder": 10
  },
  {
    "slug": "spiral-b5",
    "name": "Spiral - B5",
    "width": 180,
    "height": 245.5,
    "unit": "mm",
    "displayOrder": 11
  },
  {
    "slug": "day-book",
    "name": "Day Book",
    "width": 0,
    "height": 0,
    "unit": "mm",
    "displayOrder": 12
  },
  {
    "slug": "register",
    "name": "Register",
    "width": 0,
    "height": 0,
    "unit": "mm",
    "displayOrder": 13
  }
];

export const rulings: RulingSpec[] = [
  {
    "slug": "2-lined",
    "name": "2-Lined"
  },
  {
    "slug": "4-lined",
    "name": "4-Lined"
  },
  {
    "slug": "graph",
    "name": "Graph"
  },
  {
    "slug": "grid",
    "name": "Grid"
  },
  {
    "slug": "nepali-writing",
    "name": "Nepali Writing"
  },
  {
    "slug": "plain",
    "name": "Plain"
  }
];

export const products: Product[] = [
  {
    "id": 70,
    "slug": "1000-no-bullet-plus-copy-bullet-plus",
    "name": "1000 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 100,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 69,
    "slug": "1500-no-bullet-plus-copy-bullet-plus",
    "name": "1500 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 150,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 63,
    "slug": "200-no-bullet-plus-copy-bullet-plus",
    "name": "200 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 20,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 64,
    "slug": "300-no-bullet-plus-copy-bullet-plus",
    "name": "300 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 30,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 65,
    "slug": "400-no-bullet-plus-copy-bullet-plus",
    "name": "400 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 40,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 67,
    "slug": "500-no-bullet-plus-copy-bullet-plus",
    "name": "500 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 50,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 66,
    "slug": "600-no-bullet-plus-copy-bullet-plus",
    "name": "600 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 60,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 68,
    "slug": "800-no-bullet-plus-copy-bullet-plus",
    "name": "800 No. Bullet Plus Copy",
    "brand": "bullet-plus",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 80,
    "description": "Bullet Plus is Nawa Puspanjali's most distributed notebook, reaching students, shopkeepers, and office workers across Nepal's 77 districts. It embodies our core mission: bringing dependable, quality stationery to every corner of Nepal. Bullet Plus proves that excellence need not be expensive, and that access to quality tools is a right, not a privilege. Trusted by countless learners and professionals, Bullet Plus is how we reach students in places where quality stationery was once hard to find."
  },
  {
    "id": 62,
    "slug": "1000-no-campus-ruff-copy-campus-ruff",
    "name": "1000 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4",
      "mini-flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 100,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 57,
    "slug": "200-no-campus-ruff-copy-campus-ruff",
    "name": "200 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined"
    ],
    "mrp": 20,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 56,
    "slug": "300-no-campus-ruff-copy-campus-ruff",
    "name": "300 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "mini-flat"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "plain"
    ],
    "mrp": 30,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 58,
    "slug": "400-no-campus-ruff-copy-campus-ruff",
    "name": "400 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "mini-flat"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "plain"
    ],
    "mrp": 40,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 59,
    "slug": "500-no-campus-ruff-copy-campus-ruff",
    "name": "500 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4",
      "mini-flat"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "plain"
    ],
    "mrp": 50,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 60,
    "slug": "600-no-campus-ruff-copy-campus-ruff",
    "name": "600 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "flat",
      "mini-flat"
    ],
    "rulings": [
      "plain",
      "2-lined"
    ],
    "mrp": 60,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 61,
    "slug": "800-no-campus-ruff-copy-campus-ruff",
    "name": "800 No. Campus Ruff Copy",
    "brand": "campus-ruff",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4",
      "mini-flat"
    ],
    "rulings": [
      "plain",
      "2-lined"
    ],
    "mrp": 80,
    "description": "Campus Ruff is purposefully designed for the practice-driven learner—the student who fills pages with drafts, sketches, and experimentation. With practical paper quality and generous page counts at accessible prices, Campus Ruff empowers students to learn fearlessly, to make mistakes, and to refine their craft without financial constraint. At Nawa Puspanjali, we understand that learning is a journey of iteration, and Campus Ruff is built for every step of that journey."
  },
  {
    "id": 22,
    "slug": "1000-no-flat-practical-copy-pathsala",
    "name": "1000 No. Flat Practical Copy",
    "brand": "pathsala",
    "type": "practical-notebook",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 100,
    "description": "Practical Copies are specialized record books designed for scientific experimentation and field observation. With a durable soft cover for portability, these notebooks are engineered to document experimental procedures, observations, and results with precision. Nawa Puspanjali's Practical Copies ensure that science students from rural districts to urban centers have the tools to conduct rigorous investigations and develop critical thinking skills."
  },
  {
    "id": 6,
    "slug": "1000-no-pathsala-copy-pathsala",
    "name": "1000 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 100,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 20,
    "slug": "1000-no-pathsala-practical-copy-pathsala",
    "name": "1000 No. Pathsala Practical Copy",
    "brand": "pathsala",
    "type": "practical-notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 100,
    "description": "Practical Copies are specialized record books designed for scientific experimentation and field observation. With a durable soft cover for portability, these notebooks are engineered to document experimental procedures, observations, and results with precision. Nawa Puspanjali's Practical Copies ensure that science students from rural districts to urban centers have the tools to conduct rigorous investigations and develop critical thinking skills."
  },
  {
    "id": 23,
    "slug": "120-page-combined-practical-copy-pathsala",
    "name": "120 Page Combined Practical Copy",
    "brand": "pathsala",
    "type": "combined-practical-notebook",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 120,
    "description": "Pathsala Combined Practical Copies are comprehensive record books tailored for multi-disciplinary scientific work across chemistry, biology, physics, and beyond. With robust hard cover protection and thoughtfully structured pages, these notebooks provide a unified platform for serious scientific inquiry. We designed these for science students and educators across Nepal who demand durability and versatility in their laboratory and field work."
  },
  {
    "id": 7,
    "slug": "1200-no-pathsala-copy-pathsala",
    "name": "1200 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 120,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 8,
    "slug": "1500-no-pathsala-copy-pathsala",
    "name": "1500 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 150,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 24,
    "slug": "180-page-combined-practical-copy-pathsala",
    "name": "180 Page Combined Practical Copy",
    "brand": "pathsala",
    "type": "combined-practical-notebook",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 180,
    "description": "Pathsala Combined Practical Copies are comprehensive record books tailored for multi-disciplinary scientific work across chemistry, biology, physics, and beyond. With robust hard cover protection and thoughtfully structured pages, these notebooks provide a unified platform for serious scientific inquiry. We designed these for science students and educators across Nepal who demand durability and versatility in their laboratory and field work."
  },
  {
    "id": 10,
    "slug": "200-no-pathsala-graphs-copy-pathsala",
    "name": "200 No. Pathsala Graphs Copy",
    "brand": "pathsala",
    "type": "graph",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "graph"
    ],
    "mrp": 20,
    "description": "Pathsala Graph Notebooks from Nawa Puspanjali are precision tools for students and professionals engaged in mathematics, engineering, architecture, and technical disciplines. With precisely gridded pages that facilitate accurate plotting and technical drawing, our Graph Notebooks provide the structured framework for clear thinking and precise calculation. From rural engineering students to urban architects, we ensure that quality tools for technical work are accessible everywhere in Nepal."
  },
  {
    "id": 9,
    "slug": "2000-no-pathsala-copy-pathsala",
    "name": "2000 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 200,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 25,
    "slug": "240-page-combined-practical-copy-pathsala",
    "name": "240 Page Combined Practical Copy",
    "brand": "pathsala",
    "type": "combined-practical-notebook",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 240,
    "description": "Pathsala Combined Practical Copies are comprehensive record books tailored for multi-disciplinary scientific work across chemistry, biology, physics, and beyond. With robust hard cover protection and thoughtfully structured pages, these notebooks provide a unified platform for serious scientific inquiry. We designed these for science students and educators across Nepal who demand durability and versatility in their laboratory and field work."
  },
  {
    "id": 14,
    "slug": "300-no-drawing-flat-copy-pathsala",
    "name": "300 No. Drawing Flat Copy",
    "brand": "pathsala",
    "type": "sketch-book",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "plain"
    ],
    "mrp": 30,
    "description": "Pathsala Drawing Copies (Sketch Books) from Nawa Puspanjali are creative canvases for artists, designers, and visual thinkers. With paper carefully selected to accommodate various drawing media: pencils, charcoal, pastels, and mixed media, our Sketch Books support artistic expression and visual exploration. Distributed across Nepal, they ensure that creative potential is never limited by location or economic circumstance."
  },
  {
    "id": 1,
    "slug": "300-no-pathsala-copy-pathsala",
    "name": "300 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 30,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments, regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability, Pathsala Premium delivers the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 11,
    "slug": "300-no-pathsala-graphs-copy-pathsala",
    "name": "300 No. Pathsala Graphs Copy",
    "brand": "pathsala",
    "type": "graph",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "graph"
    ],
    "mrp": 30,
    "description": "Graph Notebooks from Nawa Puspanjali are precision tools for students and professionals engaged in mathematics, engineering, architecture, and technical disciplines. With precisely gridded pages that facilitate accurate plotting and technical drawing, our Graph Notebooks provide the structured framework for clear thinking and precise calculation. From rural engineering students to urban architects, we ensure that quality tools for technical work are accessible everywhere in Nepal."
  },
  {
    "id": 15,
    "slug": "400-no-drawing-flat-copy-pathsala",
    "name": "400 No. Drawing Flat Copy",
    "brand": "pathsala",
    "type": "sketch-book",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "plain"
    ],
    "mrp": 40,
    "description": "Pathsala Drawing Copies (Sketch Books) from Nawa Puspanjali are creative canvases for artists, designers, and visual thinkers. With paper carefully selected to accommodate various drawing media: pencils, charcoal, pastels, and mixed media, our Sketch Books support artistic expression and visual exploration. Distributed across Nepal, they ensure that creative potential is never limited by location or economic circumstance."
  },
  {
    "id": 2,
    "slug": "400-no-pathsala-copy-pathsala",
    "name": "400 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 40,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 12,
    "slug": "400-no-pathsala-graphs-copy-pathsala",
    "name": "400 No. Pathsala Graphs Copy",
    "brand": "pathsala",
    "type": "graph",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "graph"
    ],
    "mrp": 40,
    "description": "Graph Notebooks from Nawa Puspanjali are precision tools for students and professionals engaged in mathematics, engineering, architecture, and technical disciplines. With precisely gridded pages that facilitate accurate plotting and technical drawing, our Graph Notebooks provide the structured framework for clear thinking and precise calculation. From rural engineering students to urban architects, we ensure that quality tools for technical work are accessible everywhere in Nepal."
  },
  {
    "id": 16,
    "slug": "500-no-drawing-flat-copy-pathsala",
    "name": "500 No. Drawing Flat Copy",
    "brand": "pathsala",
    "type": "sketch-book",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "plain"
    ],
    "mrp": 50,
    "description": "Pathsala Drawing Copies (Sketch Books) from Nawa Puspanjali are creative canvases for artists, designers, and visual thinkers. With paper carefully selected to accommodate various drawing media: pencils, charcoal, pastels, and mixed media, our Sketch Books support artistic expression and visual exploration. Distributed across Nepal, they ensure that creative potential is never limited by location or economic circumstance."
  },
  {
    "id": 17,
    "slug": "500-no-nepali-writing-copy-pathsala",
    "name": "500 No. Nepali Writing Copy",
    "brand": "pathsala",
    "type": "nepali-writing-copy",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "nepali-writing"
    ],
    "mrp": 50,
    "description": "Pathsala Nepali Writing Copies represent Nawa Puspanjali's commitment to preserving and strengthening Nepali language and script. These specialized notebooks are designed specifically for students learning and perfecting Nepali handwriting, with pages formatted to support proper character formation, spacing, and flow. Essential for young learners and anyone seeking to master their native script, Nepali Writing Copies foster both linguistic skill and cultural pride, available in classrooms and communities across Nepal."
  },
  {
    "id": 3,
    "slug": "500-no-pathsala-copy-pathsala",
    "name": "500 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 50,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 13,
    "slug": "500-no-pathsala-graphs-copy-pathsala",
    "name": "500 No. Pathsala Graphs Copy",
    "brand": "pathsala",
    "type": "graph",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "graph"
    ],
    "mrp": 50,
    "description": "Graph Notebooks from Nawa Puspanjali are precision tools for students and professionals engaged in mathematics, engineering, architecture, and technical disciplines. With precisely gridded pages that facilitate accurate plotting and technical drawing, our Graph Notebooks provide the structured framework for clear thinking and precise calculation. From rural engineering students to urban architects, we ensure that quality tools for technical work are accessible everywhere in Nepal."
  },
  {
    "id": 18,
    "slug": "500-no-pathsala-practical-copy-pathsala",
    "name": "500 No. Pathsala Practical Copy",
    "brand": "pathsala",
    "type": "practical-notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 50,
    "description": "Practical Copies are specialized record books designed for scientific experimentation and field observation. With a durable soft cover for portability, these notebooks are engineered to document experimental procedures, observations, and results with precision. Nawa Puspanjali's Practical Copies ensure that science students from rural districts to urban centers have the tools to conduct rigorous investigations and develop critical thinking skills."
  },
  {
    "id": 4,
    "slug": "600-no-pathsala-copy-pathsala",
    "name": "600 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 60,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 21,
    "slug": "800-no-flat-practical-copy-pathsala",
    "name": "800 No. Flat Practical Copy",
    "brand": "pathsala",
    "type": "practical-notebook",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 80,
    "description": "Practical Copies are specialized record books designed for scientific experimentation and field observation. With a durable soft cover for portability, these notebooks are engineered to document experimental procedures, observations, and results with precision. Nawa Puspanjali's Practical Copies ensure that science students from rural districts to urban centers have the tools to conduct rigorous investigations and develop critical thinking skills."
  },
  {
    "id": 5,
    "slug": "800-no-pathsala-copy-pathsala",
    "name": "800 No. Pathsala Copy",
    "brand": "pathsala",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "4-lined",
      "grid",
      "2-lined",
      "plain"
    ],
    "mrp": 80,
    "description": "Pathsala Premium Notebooks represent Nawa Puspanjali's commitment to providing every Nepali student and professional with access to world-class writing instruments—regardless of where they live. Crafted from superior Wood Free paper with exceptional whiteness and durability,Pathsala Premium Notebooks deliver the refined writing experience that empowers clear thinking and confident expression. We believe that students in rural Nepal deserve the same quality tools as those in cities, and Pathsala Premium Notebooks embody this consumer-first philosophy. With an expanded page count and meticulous craftsmanship, Pathsala Premium Notebooks transform everyday note-taking into an experience of quality and dignity."
  },
  {
    "id": 19,
    "slug": "800-no-practical-copy-pathsala",
    "name": "800 No. Pathsala Practical Copy",
    "brand": "pathsala",
    "type": "practical-notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 80,
    "description": "Practical Copies are specialized record books designed for scientific experimentation and field observation. With a durable soft cover for portability, these notebooks are engineered to document experimental procedures, observations, and results with precision. Nawa Puspanjali's Practical Copies ensure that science students from rural districts to urban centers have the tools to conduct rigorous investigations and develop critical thinking skills."
  },
  {
    "id": 33,
    "slug": "pathsala-a4-spiral-notebook-100-sheet-pathsala",
    "name": "Pathsala A4 Spiral Notebook (100 Sheet)",
    "brand": "pathsala",
    "type": "spiral",
    "sizes": [
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 99,
    "description": "Pathsala Spiral Notebooks from Nawa Puspanjali offer flexible functionality for diverse needs - from classroom lectures to professional meetings to everyday documentation. The practical spiral binding allows pages to lie flat and be easily referenced or removed, adapting seamlessly to how you actually work and study. Built for students, teachers, and professionals across Nepal who value convenience without compromise."
  },
  {
    "id": 32,
    "slug": "pathsala-a4-spiral-notebook-50-sheet-pathsala",
    "name": "Pathsala A4 Spiral Notebook (50 Sheet)",
    "brand": "pathsala",
    "type": "spiral",
    "sizes": [
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 99,
    "description": "Pathsala Spiral Notebooks from Nawa Puspanjali offer flexible functionality for diverse needs - from classroom lectures to professional meetings to everyday documentation. The practical spiral binding allows pages to lie flat and be easily referenced or removed, adapting seamlessly to how you actually work and study. Built for students, teachers, and professionals across Nepal who value convenience without compromise."
  },
  {
    "id": 31,
    "slug": "pathsala-book-size-b5-spiral-notebook-50-sheet-pathsala",
    "name": "Pathsala Book Size B5 Spiral Notebook (50 Sheet)",
    "brand": "pathsala",
    "type": "spiral",
    "sizes": [
      "spiral-b5"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 99,
    "description": "Pathsala Spiral Notebooks from Nawa Puspanjali offer flexible functionality for diverse needs - from classroom lectures to professional meetings to everyday documentation. The practical spiral binding allows pages to lie flat and be easily referenced or removed, adapting seamlessly to how you actually work and study. Built for students, teachers, and professionals across Nepal who value convenience without compromise."
  },
  {
    "id": 34,
    "slug": "pathsala-flat-spiral-notebook-100-sheet-pathsala",
    "name": "Pathsala Flat Spiral Notebook (100 Sheet)",
    "brand": "pathsala",
    "type": "spiral",
    "sizes": [
      "flat"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 99,
    "description": "Pathsala Spiral Notebooks from Nawa Puspanjali offer flexible functionality for diverse needs - from classroom lectures to professional meetings to everyday documentation. The practical spiral binding allows pages to lie flat and be easily referenced or removed, adapting seamlessly to how you actually work and study. Built for students, teachers, and professionals across Nepal who value convenience without compromise."
  },
  {
    "id": 26,
    "slug": "pathsala-spiral-pad-a2-18-sheet-pathsala",
    "name": "Pathsala Spiral Pad A2 (18 Sheet)",
    "brand": "pathsala",
    "type": "spiral",
    "sizes": [
      "spiral-a2"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 99,
    "description": "Pathsala Spiral Notebooks from Nawa Puspanjali offer flexible functionality for diverse needs - from classroom lectures to professional meetings to everyday documentation. The practical spiral binding allows pages to lie flat and be easily referenced or removed, adapting seamlessly to how you actually work and study. Built for students, teachers, and professionals across Nepal who value convenience without compromise."
  },
  {
    "id": 27,
    "slug": "pathsala-spiral-pad-a2-40-sheet-pathsala",
    "name": "Pathsala Spiral Pad A2 (40 Sheet)",
    "brand": "pathsala",
    "type": "spiral",
    "sizes": [
      "spiral-a2"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 99,
    "description": "Pathsala Spiral Notebooks from Nawa Puspanjali offer flexible functionality for diverse needs - from classroom lectures to professional meetings to everyday documentation. The practical spiral binding allows pages to lie flat and be easily referenced or removed, adapting seamlessly to how you actually work and study. Built for students, teachers, and professionals across Nepal who value convenience without compromise."
  },
  {
    "id": 41,
    "slug": "1000-no-puspanjali-notebook-puspanjali",
    "name": "1000 No. Puspanjali Notebook",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 100,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 42,
    "slug": "1200-no-puspanjali-copy-puspanjali",
    "name": "1200 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 120,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 43,
    "slug": "1500-no-puspanjali-copy-puspanjali",
    "name": "1500 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "plain"
    ],
    "mrp": 150,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 35,
    "slug": "200-no-puspanjali-copy-puspanjali",
    "name": "200 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 20,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 36,
    "slug": "300-no-puspanjali-copy-puspanjali",
    "name": "300 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 30,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 37,
    "slug": "400-no-puspanjali-copy-puspanjali",
    "name": "400 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 40,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 38,
    "slug": "500-no-puspanjali-copy-puspanjali",
    "name": "500 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 50,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 39,
    "slug": "600-no-puspanjali-copy-puspanjali",
    "name": "600 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 60,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 40,
    "slug": "800-no-puspanjali-copy-puspanjali",
    "name": "800 No. Puspanjali Copy",
    "brand": "puspanjali",
    "type": "notebook",
    "sizes": [
      "book-size",
      "flat",
      "a4"
    ],
    "rulings": [
      "2-lined",
      "4-lined",
      "grid",
      "plain"
    ],
    "mrp": 80,
    "description": "Puspanjali is our heritage brand, a trusted companion to generations of Nepali students, teachers, and professionals. Built on authentic Indian Maplitho paper (Grade A), Puspanjali balances uncompromising quality with affordability, making reliable notebooks accessible to students across every district in Nepal. Whether in bustling Kathmandu classrooms or remote village schools, Puspanjali ensures that the quality of your stationery never limits the quality of your education. This is Nawa Puspanjali's promise: that a student's potential should never be held back by lack of access to good tools."
  },
  {
    "id": 44,
    "slug": "puspanjali-day-book-no-2-puspanjali",
    "name": "Puspanjali Day Book No. 2",
    "brand": "puspanjali",
    "type": "day-book",
    "sizes": [
      "day-book"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 45,
    "description": "Puspanjali Day Books are specialized financial ledgers designed for retail stores and small businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Nawa Puspanjali's Day Books support the financial literacy and transparency essential to Nepal's growing retail and small business sector."
  },
  {
    "id": 45,
    "slug": "puspanjali-day-book-no-3-puspanjali",
    "name": "Puspanjali Day Book No. 3",
    "brand": "puspanjali",
    "type": "day-book",
    "sizes": [
      "day-book"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 65,
    "description": "Puspanjali Day Books are specialized financial ledgers designed for retail stores and small businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Nawa Puspanjali's Day Books support the financial literacy and transparency essential to Nepal's growing retail and small business sector."
  },
  {
    "id": 46,
    "slug": "puspanjali-day-book-no-4-puspanjali",
    "name": "Puspanjali Day Book No. 4",
    "brand": "puspanjali",
    "type": "day-book",
    "sizes": [
      "day-book"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 75,
    "description": "Puspanjali Day Books are specialized financial ledgers designed for retail stores and small businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Nawa Puspanjali's Day Books support the financial literacy and transparency essential to Nepal's growing retail and small business sector."
  },
  {
    "id": 47,
    "slug": "puspanjali-day-book-no-5-puspanjali",
    "name": "Puspanjali Day Book No. 5",
    "brand": "puspanjali",
    "type": "day-book",
    "sizes": [
      "day-book"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 85,
    "description": "Puspanjali Day Books are specialized financial ledgers designed for retail stores and small businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Nawa Puspanjali's Day Books support the financial literacy and transparency essential to Nepal's growing retail and small business sector."
  },
  {
    "id": 48,
    "slug": "puspanjali-day-book-no-6-puspanjali",
    "name": "Puspanjali Day Book No. 6",
    "brand": "puspanjali",
    "type": "day-book",
    "sizes": [
      "day-book"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 95,
    "description": "Puspanjali Day Books are specialized financial ledgers designed for retail stores and small businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Nawa Puspanjali's Day Books support the financial literacy and transparency essential to Nepal's growing retail and small business sector."
  },
  {
    "id": 49,
    "slug": "puspanjali-day-book-no-8-puspanjali",
    "name": "Puspanjali Day Book No. 8",
    "brand": "puspanjali",
    "type": "day-book",
    "sizes": [
      "day-book"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 105,
    "description": "Puspanjali Day Books are specialized financial ledgers designed for retail stores and small businesses to track daily commercial activity. Serving as the primary record for sales, expenditure, and financial transactions, Day Books provide a clear, chronological account of daily finances. Nawa Puspanjali's Day Books support the financial literacy and transparency essential to Nepal's growing retail and small business sector."
  },
  {
    "id": 50,
    "slug": "puspanjali-register-no-2-puspanjali",
    "name": "Puspanjali Register No. 2",
    "brand": "puspanjali",
    "type": "register",
    "sizes": [
      "register"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 70,
    "description": "Puspanjali Registers from Nawa Puspanjali are professional record-keeping books designed for Nepal's shopkeepers, enterprises, and commercial operations. Built for systematic documentation and organized record-keeping, Registers serve as the backbone of business operations—tracking transactions, inventory, and correspondence with clarity and permanence. Available in every district, our Registers support the economic backbone of Nepal's communities."
  },
  {
    "id": 51,
    "slug": "puspanjali-register-no-3-puspanjali",
    "name": "Puspanjali Register No. 3",
    "brand": "puspanjali",
    "type": "register",
    "sizes": [
      "register"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 90,
    "description": "Puspanjali Registers from Nawa Puspanjali are professional record-keeping books designed for Nepal's shopkeepers, enterprises, and commercial operations. Built for systematic documentation and organized record-keeping, Registers serve as the backbone of business operations—tracking transactions, inventory, and correspondence with clarity and permanence. Available in every district, our Registers support the economic backbone of Nepal's communities."
  },
  {
    "id": 52,
    "slug": "puspanjali-register-no-4-puspanjali",
    "name": "Puspanjali Register No. 4",
    "brand": "puspanjali",
    "type": "register",
    "sizes": [
      "register"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 110,
    "description": "Puspanjali Registers from Nawa Puspanjali are professional record-keeping books designed for Nepal's shopkeepers, enterprises, and commercial operations. Built for systematic documentation and organized record-keeping, Registers serve as the backbone of business operations—tracking transactions, inventory, and correspondence with clarity and permanence. Available in every district, our Registers support the economic backbone of Nepal's communities."
  },
  {
    "id": 53,
    "slug": "puspanjali-register-no-5-puspanjali",
    "name": "Puspanjali Register No. 5",
    "brand": "puspanjali",
    "type": "register",
    "sizes": [
      "register"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 130,
    "description": "Puspanjali Registers from Nawa Puspanjali are professional record-keeping books designed for Nepal's shopkeepers, enterprises, and commercial operations. Built for systematic documentation and organized record-keeping, Registers serve as the backbone of business operations—tracking transactions, inventory, and correspondence with clarity and permanence. Available in every district, our Registers support the economic backbone of Nepal's communities."
  },
  {
    "id": 54,
    "slug": "puspanjali-register-no-6-puspanjali",
    "name": "Puspanjali Register No. 6",
    "brand": "puspanjali",
    "type": "register",
    "sizes": [
      "register"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 150,
    "description": "Puspanjali Registers from Nawa Puspanjali are professional record-keeping books designed for Nepal's shopkeepers, enterprises, and commercial operations. Built for systematic documentation and organized record-keeping, Registers serve as the backbone of business operations—tracking transactions, inventory, and correspondence with clarity and permanence. Available in every district, our Registers support the economic backbone of Nepal's communities."
  },
  {
    "id": 55,
    "slug": "puspanjali-register-no-8-puspanjali",
    "name": "Puspanjali Register No. 8",
    "brand": "puspanjali",
    "type": "register",
    "sizes": [
      "register"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 180,
    "description": "Puspanjali Registers from Nawa Puspanjali are professional record-keeping books designed for Nepal's shopkeepers, enterprises, and commercial operations. Built for systematic documentation and organized record-keeping, Registers serve as the backbone of business operations—tracking transactions, inventory, and correspondence with clarity and permanence. Available in every district, our Registers support the economic backbone of Nepal's communities."
  },
  {
    "id": 28,
    "slug": "puspanjali-spiral-pad-p2-n-20-sheet-puspanjali",
    "name": "Puspanjali Spiral Pad P2 (N) (20 Sheet)",
    "brand": "puspanjali",
    "type": "spiral",
    "sizes": [
      "spiral-p2"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 99,
    "description": "Puspanjali Spiral Notebooks bring the trusted reliability of our heritage brand to modern, flexible note-taking. With the practical spiral binding that allows pages to lie flat and be easily referenced or removed, these notebooks adapt seamlessly to how students, teachers, and professionals across Nepal actually work and study. Built on authentic Indian Maplitho paper (Grade A), Puspanjali Spiral Notebooks deliver dependable quality at an affordable price, proving that convenience and reliability need not come at a premium. From classrooms in rural villages to offices in Kathmandu, Puspanjali Spiral Notebooks are trusted companions for everyday documentation and learning."
  },
  {
    "id": 29,
    "slug": "puspanjali-spiral-pad-p2-n-50-sheet-puspanjali",
    "name": "Puspanjali Spiral Pad P2 (N) (50 Sheet)",
    "brand": "puspanjali",
    "type": "spiral",
    "sizes": [
      "spiral-p2"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 99,
    "description": "Puspanjali Spiral Notebooks bring the trusted reliability of our heritage brand to modern, flexible note-taking. With the practical spiral binding that allows pages to lie flat and be easily referenced or removed, these notebooks adapt seamlessly to how students, teachers, and professionals across Nepal actually work and study. Built on authentic Indian Maplitho paper (Grade A), Puspanjali Spiral Notebooks deliver dependable quality at an affordable price, proving that convenience and reliability need not come at a premium. From classrooms in rural villages to offices in Kathmandu, Puspanjali Spiral Notebooks are trusted companions for everyday documentation and learning."
  },
  {
    "id": 30,
    "slug": "puspanjali-spiral-pad-p5-plus-50-sheet-puspanjali",
    "name": "Puspanjali Spiral Pad P5 Plus (50 Sheet)",
    "brand": "puspanjali",
    "type": "spiral",
    "sizes": [
      "spiral-p5-plus"
    ],
    "rulings": [
      "2-lined"
    ],
    "mrp": 99,
    "description": "Puspanjali Spiral Notebooks bring the trusted reliability of our heritage brand to modern, flexible note-taking. With the practical spiral binding that allows pages to lie flat and be easily referenced or removed, these notebooks adapt seamlessly to how students, teachers, and professionals across Nepal actually work and study. Built on authentic Indian Maplitho paper (Grade A), Puspanjali Spiral Notebooks deliver dependable quality at an affordable price, proving that convenience and reliability need not come at a premium. From classrooms in rural villages to offices in Kathmandu, Puspanjali Spiral Notebooks are trusted companions for everyday documentation and learning."
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
