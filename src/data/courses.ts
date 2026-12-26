export const categories = [
  { id: "mobile", name: "行動應用開發" },
  { id: "data", name: "資料庫/資料科學" },
  { id: "frontend", name: "前端語言" },
  { id: "backend", name: "後端語言" },
  { id: "system", name: "作業系統與伺服器" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export const categoryName = (id: CategoryId) =>
  categories.find((category) => category.id === id)!.name;

export interface Course {
  slug: string;
  title: string;
  category: CategoryId;
  summary: string;
  /** 每堂 50 分鐘的單價，依堂數遞減。 */
  plans: { lessons: number; price: number }[];
  teacher: {
    id: "teacher01" | "teacher02" | "teacher03" | "teacher04" | "teacher06";
    name: string;
    education: string;
    experience: string;
    languages: string;
    level: string;
    bio: string[];
  };
  outcomes: string[];
  question: string;
  answer: string[];
}

const plans = (...prices: [number, number, number, number]) =>
  [1, 3, 10, 20].map((lessons, index) => ({ lessons, price: prices[index]! }));

export const courses: Course[] = [
  {
    slug: "html",
    title: "基礎前端 - HTML",
    category: "frontend",
    summary:
      "帶領無基礎的平民老百姓，從最基礎的 HTML 語法出發，使用最淺顯易懂的語言與生活隨處可見的例子，輕鬆進入網頁架設的世界，完成一個基礎的網頁架設。",
    plans: plans(1600, 1400, 1000, 900),
    teacher: {
      id: "teacher01",
      name: "Belinda",
      education: "國立中央大學 資訊工程 碩士 畢業",
      experience: "2020.08 - 迄今 上市企業 韌體工程師",
      languages: "中文/英文",
      level: "入門",
      bio: [
        "目前任職於上市企業 韌體工程師，撰寫各種微控制器韌體程式，如作業系統、系統軟體、裝置控制程式、驅動程式、網路應用程式、系統整合程式、數位訊號處理程式等。",
        "興趣是幫助他人學習程式語言，我相信，透過清楚的講解與示範，任何人都可以學好編寫程式與電腦科學中的複雜概念",
      ],
    },
    outcomes: [
      "網頁設計，基礎知識",
      "HTML 語法，概念實作能力",
      "CSS , Javascript 概念與知識",
      "能做出一個基礎的HTML 網頁",
    ],
    question: "什麼是 HTML，為什麼要打造網頁，就一定要先學它？",
    answer: [
      "HTML元素是構建網站的基石。HTML允許嵌入圖像與物件，並且可以用於建立互動式表單，它被用來結構化資訊——例如標題、段落和列表等等，也可用來在一定程度上描述文件的外觀和語意。",
      "當你掌握了HTML，就可以開始規劃並建置你想要的網頁內容 !",
    ],
  },
  {
    slug: "python",
    title: "2022 Python 全攻略｜從入門到實務",
    category: "backend",
    summary:
      "Python支援多種程式設計範式，包括函數式、指令式、反射式、結構化和物件導向程式設計，它擁有動態型別系統和垃圾回收功能，能夠自動管理記憶體使用，本堂課帶你無痛入門，開發簡單的應用！",
    plans: plans(2200, 2000, 1700, 1500),
    teacher: {
      id: "teacher02",
      name: "Guava",
      education: "資訊管理 學士 畢業",
      experience: "2017.03 - 迄今 新創公司 後端工程師",
      languages: "中文/英文",
      level: "入門到進階",
      bio: [
        "平常負責 API 與內部自動化工具，最常被同事問的問題是「這件事能不能寫成程式」。",
        "上課時會先帶你把想做的事拆成小步驟，再一步一步寫成程式，遇到錯誤訊息也一起讀懂。",
      ],
    },
    outcomes: [
      "變數、流程控制與函式",
      "用檔案與套件處理日常資料",
      "串接公開 API",
      "完成一個自己的小工具",
    ],
    question: "第一個程式語言，為什麼適合選 Python？",
    answer: [
      "Python 的語法接近日常英文，可以少花時間記符號，把心力放在解決問題的方法上。",
      "學會之後，網站後端、資料分析和自動化都用得到，換到其他語言時也能沿用同樣的觀念。",
    ],
  },
  {
    slug: "line-bot",
    title: "活用 Line Bot ｜APP 開發到上架完整實戰攻略",
    category: "mobile",
    summary:
      "Line Bot 可用於實用的目的，如客戶服務或資訊獲取，有些聊天機器人會搭載自然語言處理系統，但大多簡單的系統只會擷取輸入的關鍵字，再從語料庫中找尋最合適的應答句，本堂課會帶你了解 Line Bot 如何結合其他工具的應用。",
    plans: plans(1800, 1600, 1200, 1100),
    teacher: {
      id: "teacher03",
      name: "Joe",
      education: "資訊工程 碩士 畢業",
      experience: "2018.06 - 迄今 軟體公司 App 工程師",
      languages: "中文",
      level: "中階",
      bio: [
        "做過訂位、客服與會員通知等聊天機器人，熟悉從需求討論到上線維護的完整流程。",
        "課程會用你自己的題目練習，下課後就能繼續把它做完。",
      ],
    },
    outcomes: [
      "建立並設定 Line Bot 帳號",
      "用 Webhook 接收與回覆訊息",
      "設計選單與關鍵字回覆",
      "把服務部署上線",
    ],
    question: "沒有寫過後端，也能做出 Line Bot 嗎？",
    answer: [
      "可以。只要懂基本的程式語法，就能從關鍵字回覆開始，再慢慢加上資料庫與外部服務。",
      "課程會先完成一個能對話的版本，讓你看到每段程式的作用，再依進度加上新功能。",
    ],
  },
  {
    slug: "linux",
    title: "Linux 零基礎七天入門｜入門到實務",
    category: "system",
    summary:
      "Linux是一種自由和開放原始碼的類UNIX作業系統，作業系統中包含了許多使用者圖形介面和其他實用工具。課程會一步一步帶著你走，讓你能夠從頭開始學習程式語言的基本語法",
    plans: plans(1100, 1000, 800, 700),
    teacher: {
      id: "teacher04",
      name: "Lina",
      education: "資訊科學 學士 畢業",
      experience: "2016.09 - 迄今 雲端服務商 系統工程師",
      languages: "中文/英文",
      level: "入門",
      bio: [
        "每天的工作都在終端機裡，從伺服器建置、監控到故障排除都親手處理。",
        "我會用實際的操作情境帶你認識指令，不用死背，用過幾次自然就會記得。",
      ],
    },
    outcomes: [
      "檔案、權限與程序的基本觀念",
      "常用指令與 Shell 腳本",
      "用 SSH 管理遠端主機",
      "架設一台簡單的網站伺服器",
    ],
    question: "平常用 Windows 或 Mac，為什麼還要學 Linux？",
    answer: [
      "多數網站和雲端服務都在 Linux 上執行，看得懂指令與紀錄檔，才知道自己的程式在主機上發生了什麼事。",
      "課程使用虛擬機器練習，不會影響你原本的電腦。",
    ],
  },
  {
    slug: "sql",
    title: "SQL 資料分析｜從查詢到報表",
    category: "data",
    summary:
      "SQL 是與資料庫溝通的語言，不論是整理訂單、分析會員或製作報表都會用到。課程從一張表格開始，帶你學會篩選、分組與合併資料，把散落的數字整理成看得懂的答案。",
    plans: plans(1900, 1700, 1400, 1200),
    teacher: {
      id: "teacher06",
      name: "Iris",
      education: "統計學 碩士 畢業",
      experience: "2019.01 - 迄今 電商公司 資料分析師",
      languages: "中文/英文",
      level: "入門到中階",
      bio: [
        "在電商公司負責銷售與會員分析，每天都用 SQL 回答各部門的問題。",
        "比起背語法，我更在意你能不能把一個問題，換成資料庫聽得懂的句子。",
      ],
    },
    outcomes: [
      "資料表與關聯的概念",
      "用條件、排序與分組整理資料",
      "合併多張資料表",
      "製作一份每週更新的報表",
    ],
    question: "會用試算表了，還需要學 SQL 嗎？",
    answer: [
      "資料只有幾百筆時，試算表就很好用。資料變多，或需要合併好幾個來源時，SQL 會更快也更不容易出錯。",
      "兩者可以搭配使用：用 SQL 取出需要的資料，再放進試算表畫成圖表。",
    ],
  },
];

export const findCourse = (slug: string | null | undefined) =>
  courses.find((course) => course.slug === slug);

export const lessonLabel = (lessons: number) => `${lessons}堂50分鐘`;
export const price = (amount: number) => `NT$${amount}`;
