// $(function () {
//   var bar = new ProgressBar.Line("#loading_text", {
//     easing: "easeIn",
//     duration: 4000, // 1.5秒かけてゆっくりカウント
//     strokeWidth: 0, // プログレスバー自体は消す
//     text: {
//       style: {
//         // スタイルはSCSS（CSS）に任せるため、最低限に整理
//         color: "#000000",
//         "font-size": "40px",
//         "white-space": "nowrap",
//       },
//       autoStyleContainer: false,
//     },
//     step: function (state, bar) {
//       // Loading と ◯% の間にスペースを入れる
//       bar.setText(
//         "Loading &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; " +
//           Math.round(bar.value() * 100) +
//           " %",
//       );
//     },
//   });

//   // 100%までアニメーション
//   bar.animate(1.0, function () {
//     var loadingElement = document.getElementById("loading");

//     if (loadingElement) {
//       // 1. 自動ドアを開くクラスを追加
//       loadingElement.classList.add("open");
//     }

//     // 2. 扉が開ききった（1.2秒後）の余韻を見て、完全に要素を消す
//     setTimeout(function () {
//       if (loadingElement) {
//         loadingElement.style.display = "none";
//       }
//     }, 4000);
//   });
// });

// const target = document.querySelector(".recommend");
// const smoothDistance = 10; // この手前10pxで滑らかに

// window.addEventListener("scroll", () => {
//   const rect = target.getBoundingClientRect();

//   // セクション手前 smoothDistance 以内なら滑らかスクロール
//   if (rect.top > 0 && rect.top < smoothDistance) {
//     // 手前200pxでスクロール量を半分にして“減速”させるイメージ
//     window.scrollBy({
//       top: (rect.top / smoothDistance) * 15, // 10pxを調整
//       behavior: "smooth",
//     });
//   }
// });

// // ＊＊＊ハイブリッドスクロール＊＊＊
// gsap.registerPlugin(ScrollTrigger);

// const wrapper = document.querySelector(".horizontal");

// gsap.to(wrapper, {
//   x: () => -(wrapper.scrollWidth - window.innerWidth),
//   ease: "power1.inOut",
//   scrollTrigger: {
//     trigger: ".recommend",
//     start: "top top",
//     end: () => "+=" + (wrapper.scrollWidth - window.innerWidth + 650),
//     pin: true,
//     scrub: 2,
//     invalidateOnRefresh: true,
//   },
// });

// // ＊＊＊モーダル＊＊＊
// const modal = document.getElementById("modal");
// const modalText = document.getElementById("modalText");
// const buttons = document.querySelectorAll(".openBtn");
// const closeBtn = document.getElementById("closeBtn");

// // 開く
// buttons.forEach((btn) => {
//   btn.addEventListener("click", (e) => {
//     e.preventDefault(); // ← aタグ対策

//     const text = btn.dataset.text;
//     modalText.innerHTML = text; // ← ここ超重要！

//     modal.classList.add("is-active");
//   });
// });

// // 閉じる
// closeBtn.addEventListener("click", () => {
//   modal.classList.remove("is-active");
// });

// // 背景クリックで閉じる
// modal.addEventListener("click", (e) => {
//   if (e.target === modal) {
//     modal.classList.remove("is-active");
//   }
// });

// ===============================
// ローディング（トップページのみ）
// ===============================
$(function () {
  const loadingText = document.querySelector("#loading_text");

  // 要素があるページだけ実行
  if (loadingText) {
    var bar = new ProgressBar.Line("#loading_text", {
      easing: "easeIn",
      duration: 4000,
      strokeWidth: 0,
      text: {
        style: {
          color: "#000000",
          fontSize: "40px",
          whiteSpace: "nowrap",
        },
        autoStyleContainer: false,
      },
      step: function (state, bar) {
        bar.setText("Loading　　　　" + Math.round(bar.value() * 100) + " %");
      },
    });

    bar.animate(1.0, function () {
      var loadingElement = document.getElementById("loading");

      if (loadingElement) {
        loadingElement.classList.add("open");
      }

      setTimeout(function () {
        if (loadingElement) {
          loadingElement.style.display = "none";
        }
      }, 4000);
    });
  }
});

// ===============================
// リード文 フェードイン
// ===============================
$(window).on("scroll", function () {
  $(".lead p").each(function () {
    let scroll = $(window).scrollTop();
    let target = $(this).offset().top;
    let windowHeight = $(window).height();

    if (scroll > target - windowHeight + 100) {
      $(this).addClass("text-fade-in");
    }
  });
});

// ===============================
// 手前だけ滑らかスクロール
// ===============================
const target = document.querySelector(".recommend");

if (target) {
  const smoothDistance = 10;

  window.addEventListener("scroll", () => {
    const rect = target.getBoundingClientRect();

    if (rect.top > 0 && rect.top < smoothDistance) {
      window.scrollBy({
        top: (rect.top / smoothDistance) * 15,
        behavior: "smooth",
      });
    }
  });
}

// ===============================
// GSAP 横スクロール
// ===============================
const wrapper = document.querySelector(".horizontal");

if (wrapper) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(wrapper, {
    x: () => -(wrapper.scrollWidth - window.innerWidth),
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".recommend",
      start: "top top",
      end: () => "+=" + (wrapper.scrollWidth - window.innerWidth + 650),
      pin: true,
      scrub: 2,
      invalidateOnRefresh: true,
    },
  });
}

// ===============================
// よく選ばれる 利用者様の声 フェードイン
// ===============================
$(window).scroll(function () {
  $(".popular-img, .review-content").each(function () {
    let scroll = $(window).scrollTop();
    let target = $(this).offset().top;
    let windowHeight = $(window).height();

    // デフォルト（popular-img用）
    let offset = 100;

    // review-contentだけ変更
    if ($(this).hasClass("review-content")) {
      offset = 50;
    }

    if (scroll > target - windowHeight + offset) {
      $(this).css("opacity", "1");
      $(this).css("transform", "translateY(0)");
    }
  });
});

// ===============================
// モーダル
// ===============================
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const buttons = document.querySelectorAll(".openBtn");
const closeBtn = document.getElementById("closeBtn");

// 要素が存在するページだけ実行
if (modal && modalText && buttons.length > 0 && closeBtn) {
  // 開く
  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const text = btn.dataset.text;
      modalText.innerHTML = text;

      modal.classList.add("is-active");
    });
  });

  // 閉じる（×ボタン）
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("is-active");
  });

  // 背景クリックで閉じる
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("is-active");
    }
  });
}

// ===============================
// 入力内容を保存
// ===============================
const formBtn = document.querySelector(".checkout-page .btn");

if (formBtn) {
  formBtn.addEventListener("click", () => {
    const name = document.getElementById("name")?.value;
    const postCode = document.getElementById("post-code")?.value;
    const adress = document.getElementById("adress")?.value;
    const email = document.getElementById("email")?.value;
    const tel = document.getElementById("tel")?.value;

    localStorage.setItem("name", name);
    localStorage.setItem("postCode", postCode);
    localStorage.setItem("adress", adress);
    localStorage.setItem("email", email);
    localStorage.setItem("tel", tel);
  });
}

// ===============================
// 入力内容を表示
// ===============================
const name = localStorage.getItem("name");
const postCode = localStorage.getItem("postCode");
const adress = localStorage.getItem("adress");
const email = localStorage.getItem("email");
const tel = localStorage.getItem("tel");

// 要素があるページだけ実行
if (document.getElementById("name")) {
  document.getElementById("name").textContent = name;
  document.getElementById("post-code").textContent = postCode;
  document.getElementById("adress").textContent = adress;
  document.getElementById("email").textContent = email;
  document.getElementById("tel").textContent = tel;
}

const fields = [
  { id: "name", key: "name" },
  { id: "post-code", key: "postCode" },
  { id: "adress", key: "adress" },
  { id: "email", key: "email" },
  { id: "tel", key: "tel" },
];

window.addEventListener("DOMContentLoaded", () => {
  fields.forEach((field) => {
    const el = document.getElementById(field.id);
    if (el) {
      el.value = localStorage.getItem(field.key) || "";
    }
  });
});

function goToBuy(id) {
  sessionStorage.setItem("productId", id);
  window.location.href = "purchase.html";
}

const products = {
  m1: { name: "クスノキの番人", price: 1980 },
  m2: { name: "名探偵のままでいて", price: 880 },
  m3: { name: "人間標本", price: 1870 },
  m4: { name: "暁星", price: 1980 },
  m5: { name: "一次元の挿し木", price: 899 },
  m6: { name: "変な地図", price: 1760 },
  m7: {
    name: "むかしむかしあるところに、やっぱり死体がありました。",
    price: 814,
  },
  m8: { name: "六人の嘘つきな大学生", price: 814 },
  m9: { name: "方舟", price: 913 },
  m10: { name: "BUTTER", price: 1045 },
  m11: { name: "＃真相をお話しします", price: 1705 },
  m12: { name: "変な家２ ~11の間取り図~", price: 1650 },
  lo1: { name: "傲慢と善良", price: 891 },
  lo2: { name: "夜は短し歩けよ乙女", price: 858 },
  lo3: { name: "汝、星のごとく", price: 990 },
  lo4: { name: "夜が明けたら、いちばんに君に会いにいく", price: 891 },
  lo5: { name: "推し、燃ゆ", price: 1540 },
  lo6: { name: "かがみの孤城", price: 1980 },
  lo7: { name: "成瀬は天下を取りにいく", price: 693 },
  lo8: { name: "君の膵臓をたべたい", price: 733 },
  lo9: { name: "あの花が咲く丘で、君とまた出会えたら。", price: 781 },
  lo10: { name: "マチネの終わりに", price: 1870 },
  lo11: { name: "さんかく", price: 1650 },
  lo12: { name: "花束みたいな恋をした", price: 1100 },
  f1: {
    name: "豹頭の仮面 〈（１）〉 - グイン・サーガ１ （改訂版）",
    price: 638,
  },
  f2: { name: "影との戦い―ゲド戦記〈１〉", price: 902 },
  f3: { name: "ブレイブ・ストーリー(上)", price: 924 },
  f4: { name: "ムゲンのｉ〈上〉", price: 770 },
  f5: { name: "モモ", price: 880 },
  f6: { name: "レーエンデ国物語", price: 2145 },
  f7: { name: "銀の犬", price: 814 },
  f8: { name: "鹿の王〈１〉", price: 902 },
  f9: { name: "白銀の墟　玄の月〈１〉十二国記", price: 825 },
  f10: { name: "図書館の魔女〈第１巻〉", price: 748 },
  f11: { name: "精霊の守り人", price: 825 },
  f12: { name: "夜市", price: 792 },
  s1: { name: "図書館戦争―図書館戦争シリーズ〈１〉", price: 733 },
  s2: { name: "三体", price: 1595 },
  s3: { name: "死の鳥", price: 1320 },
  s4: { name: "時をかける少女 （改版）", price: 748 },
  s5: { name: "ハーモニー （新版）", price: 1045 },
  s6: { name: "アルジャーノンに花束を （新版）", price: 1320 },
  s7: { name: "旅のラゴス （改版）", price: 649 },
  s8: { name: "夏への扉 （新版）", price: 1078 },
  s9: { name: "虐殺器官", price: 1100 },
  s10: { name: "ボッコちゃん （改版）", price: 781 },
  s11: { name: "プロジェクト・ヘイル・メアリー 〈上〉", price: 2310 },
  s12: { name: "アイの物語", price: 814 },
  c1: { name: "夜明けのすべて", price: 1650 },
  c2: { name: "カフネ", price: 1870 },
  c3: { name: "正欲", price: 2090 },
  c4: { name: "お探し物は図書室まで", price: 1760 },
  c5: { name: "コンビニ人間", price: 693 },
  c6: { name: "木曜日にはココアを", price: 704 },
  c7: { name: "猫を処方いたします。", price: 924 },
  c8: { name: "今日のハチミツ、あしたの私", price: 682 },
  c9: { name: "ライオンのおやつ", price: 792 },
  c10: { name: "ほろよい読書", price: 715 },
  c11: { name: "ほどなく、お別れです", price: 726 },
  c12: { name: "ときどき旅に出るカフェ", price: 693 },
  li1: { name: "薬屋のひとりごと", price: 638 },
  li2: {
    name: "本好きの下剋上―兵士の娘〈１〉",
    price: 1320,
  },
  li3: { name: "ようこそ実力至上主義の教室へ", price: 814 },
  li4: { name: "負けヒロインが多すぎる！", price: 836 },
  li5: { name: "青春ブタ野郎はバニーガール先輩の夢を見ない", price: 814 },
  li6: { name: "この素晴らしい世界に祝福を！―あぁ、駄女神さま", price: 704 },
  li7: { name: "Ｒｅ：ゼロから始める異世界生活〈１〉", price: 814 },
  li8: { name: "無職転生―異世界行ったら本気だす〈１〉", price: 1320 },
  li9: {
    name: "ダンジョンに出会いを求めるのは間違っているだろうか",
    price: 814,
  },
  li10: { name: "汝、暗君を愛せよ", price: 1540 },
  li11: {
    name: "とんでもスキルで異世界放浪メシ〈１〉豚の生姜焼き×伝説の魔獣",
    price: 1430,
  },
  li12: { name: "転生したらスライムだった件 〈１〉", price: 847 },
};

// const id = sessionStorage.getItem("productId");
// const product = products[id];

// // 表示
// document.querySelector(".product-name").textContent = product.name;
// document.querySelector(".price").textContent = product.price + "円";
const id = sessionStorage.getItem("productId");
const product = products[id];

const nameEl = document.querySelector(".product-name");
const priceEl = document.querySelector(".price");

if (nameEl && priceEl && product) {
  nameEl.textContent = product.name;
  priceEl.textContent = product.price + "円";
}
// A 1.5倍
$(window).scroll(function () {
  $(".company-text").each(function () {
    const scroll = $(window).scrollTop();
    const target = $(this).offset().top;
    const windowHeight = $(window).height();

    if (scroll > target - windowHeight + 100) {
      $(this).addClass("active");
    }
  });
});

// 送信ボタンの「送信されました」
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.querySelector(".submit");
  const submitbtn = document.querySelector(".submit-btn");

  btn.addEventListener("click", function (e) {
    e.preventDefault();

    submitbtn.classList.add("send");

    setTimeout(() => {
      submitbtn.classList.remove("send");
    }, 5000);
  });
});
