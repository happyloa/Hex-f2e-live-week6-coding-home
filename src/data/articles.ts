export interface Article {
  slug: string;
  image: "article01" | "article02" | "article03";
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
}

export const articles: Article[] = [
  {
    slug: "frontend-roadmap",
    image: "article01",
    title: "2022 前端開發者學習地圖",
    summary:
      "轉職為前端的這條職業路上該如何發展？本篇為前端開發者提供學習地圖參考",
    sections: [
      {
        heading: "先把網頁的三塊基礎打穩",
        paragraphs: [
          "HTML 負責內容，CSS 負責外觀，JavaScript 負責互動。先分清楚三者的工作，之後看到任何網頁，都能拆解出它是怎麼做的。",
        ],
        list: [
          "用語意標籤寫出一頁完整的內容",
          "用 Flexbox 與 Grid 排出桌機和手機版面",
          "用 JavaScript 做出選單、表單檢查等互動",
        ],
      },
      {
        heading: "用一份設計稿練習切版",
        paragraphs: [
          "看懂每個語法之後，最快的進步方式是照著設計稿做出整個網站。過程中會遇到間距、斷點和元件重複的問題，這些都是工作時每天會碰到的事。",
        ],
      },
      {
        heading: "再學框架與協作工具",
        paragraphs: [
          "當你開始覺得重複的程式很難維護，就是學習框架的好時機。選一個框架深入，同時養成用 Git 記錄修改的習慣，就能和其他人一起開發。",
        ],
      },
      {
        heading: "把作品整理成別人看得懂的樣子",
        paragraphs: [
          "每個作品都寫下解決了什麼問題、做了哪些取捨。比起數量，面試官更想知道你怎麼思考。",
        ],
      },
    ],
  },
  {
    slug: "engineer-roles",
    image: "article02",
    title: "軟體工程師有哪些類別",
    summary:
      "軟體工程師領域廣闊，許多人仍然對此相關職務感到陌生，本篇就介紹主流的軟體工程師職務",
    sections: [
      {
        heading: "前端工程師",
        paragraphs: [
          "負責使用者看得到、點得到的部分。除了把設計稿變成網頁，也要顧及載入速度、不同裝置的呈現，以及每個人都能順利操作。",
        ],
      },
      {
        heading: "後端工程師",
        paragraphs: [
          "負責資料與商業邏輯，例如會員、訂單和付款。後端的工作不太容易被看見，但系統是否穩定、資料是否正確，都由這裡決定。",
        ],
      },
      {
        heading: "行動應用工程師",
        paragraphs: [
          "開發手機與平板上的 App，需要熟悉平台的設計慣例、權限與上架流程。",
        ],
      },
      {
        heading: "資料與維運工程師",
        paragraphs: [
          "資料工程師把散落的資料整理成可以分析的樣子，維運工程師則讓服務持續運作。喜歡找出問題根源的人，會很適合這兩種工作。",
        ],
      },
      {
        heading: "還不確定喜歡哪一種？",
        paragraphs: [
          "可以各花一兩週做一個小作品：一頁網頁、一支 API、一段資料整理的程式。做起來不覺得累的那一個，通常就是答案。",
        ],
      },
    ],
  },
  {
    slug: "free-resources",
    image: "article03",
    title: "免費 25 小時前端教學資源",
    summary:
      "這篇文章規劃了適合「前端工程師」的學習地圖，讓新進的學生了解如何選擇課程",
    sections: [
      {
        heading: "先決定目標，再挑教材",
        paragraphs: [
          "免費資源很多，最容易發生的狀況是每一種都看一點，卻沒有做完任何東西。先寫下一個想完成的作品，再回頭找需要的內容。",
        ],
      },
      {
        heading: "25 小時可以這樣分配",
        paragraphs: ["以每天一小時計算，大約一個月就能完成第一個作品。"],
        list: [
          "HTML 與語意標籤：4 小時",
          "CSS 排版與響應式設計：8 小時",
          "JavaScript 基礎：8 小時",
          "完成一頁作品並放上網路：5 小時",
        ],
      },
      {
        heading: "什麼時候需要找老師？",
        paragraphs: [
          "如果同一個問題卡住超過兩天，或看得懂範例卻寫不出自己的程式，找人一起看會省下很多時間。一對一課程可以直接從你卡住的地方開始。",
        ],
      },
    ],
  },
];
