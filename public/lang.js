// 言語の決定と切替（Issue #4。idle-agent-hub の public/lang.js と同じ作り）。
// 全ページは同じ HTML に ja と en を両方持ち、global.css が <html data-lang> で片方だけを表示する。
// <head> で同期読み込み（defer なし）するので、本文を読む前に <html data-lang>・lang が決まり、
// 初回フレームでちらつかない。言語は「保存した選択（localStorage の lang: en | ja）」→
// 「ブラウザの第一言語（navigator.languages[0]）が ja で始まれば ja、それ以外は en」の順。
// JS なしの既定は英語（HTML の素の状態が英語）。切替は English / 日本語 の 2 択（idle-agent-hub と違い
// 「ブラウザの言語」へ戻す項目は無い。選んだ言語は保存され、以後は自動判定より優先）。
;(() => {
  const KEY = "lang";
  const html = document.documentElement;

  // 保存した選択（無ければ null）。保存できない環境では、ページを閉じるまでの間だけ保持する。
  let chosen = null;
  const read = () => {
    try {
      const value = localStorage.getItem(KEY);
      return value === "en" || value === "ja" ? value : null;
    } catch {
      return chosen;
    }
  };
  const write = (choice) => {
    chosen = choice;
    try {
      localStorage.setItem(KEY, chosen);
    } catch {
      // 保存できなければ、ページを閉じるまで有効。
    }
  };
  const browser = () =>
    String((navigator.languages && navigator.languages[0]) || navigator.language || "")
      .toLowerCase()
      .startsWith("ja")
      ? "ja"
      : "en";
  // 保存した選択が先。無ければブラウザの第一言語が ja のときだけ ja、それ以外は en（落とし先は英語）。
  const current = () => read() ?? browser();

  // 属性（alt・aria-label・title・lang など）は data-ja-<名前> / data-en-<名前> に両言語を持つ。
  // <title> は data-ja / data-en。
  function swapAttributes(lang) {
    for (const element of document.querySelectorAll("[data-i18n]")) {
      for (const attribute of [...element.attributes]) {
        if (!attribute.name.startsWith("data-" + lang + "-")) continue;
        element.setAttribute(attribute.name.slice(("data-" + lang + "-").length), attribute.value);
      }
    }
    const title = document.querySelector("title[data-ja][data-en]");
    if (title) title.textContent = title.getAttribute("data-" + lang);
  }

  function updateImageLoading(lang) {
    for (const img of document.querySelectorAll("img[data-eager-visible]")) {
      img.loading = img.closest(".i-" + lang) ? "eager" : "lazy";
    }
  }

  function apply(lang) {
    html.dataset.lang = lang;
    html.lang = lang;
    if (document.readyState !== "loading") swapAttributes(lang);
    updateImageLoading(lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  apply(current());
  document.addEventListener("DOMContentLoaded", () => {
    swapAttributes(current());
  });
  // 他のタブで切り替えたら追従する。
  window.addEventListener("storage", (event) => {
    if (event.key === KEY) apply(current());
  });

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("lang-button");
    const menu = document.getElementById("lang-menu");
    if (!button || !menu) return;
    const items = [...menu.querySelectorAll('[role="menuitemradio"]')];
    const show = () => {
      const choice = current();
      for (const item of items) item.setAttribute("aria-checked", String(item.dataset.lang === choice));
    };
    const close = (focusButton) => {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (focusButton) button.focus();
    };
    const open = () => {
      show();
      menu.hidden = false;
      button.setAttribute("aria-expanded", "true");
      (items.find((item) => item.getAttribute("aria-checked") === "true") ?? items[0]).focus();
    };
    const choose = (choice) => {
      write(choice);
      apply(current());
      show();
      close(true);
    };

    show();
    button.hidden = false;
    button.addEventListener("click", () => (menu.hidden ? open() : close(true)));
    button.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && menu.hidden) {
        event.preventDefault();
        open();
      }
    });
    for (const item of items) item.addEventListener("click", () => choose(item.dataset.lang));
    menu.addEventListener("keydown", (event) => {
      const at = items.indexOf(document.activeElement);
      const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (move) {
        event.preventDefault();
        items[(at + move + items.length) % items.length].focus();
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        items[event.key === "Home" ? 0 : items.length - 1].focus();
      } else if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      } else if (event.key === "Tab") {
        close(false);
      }
    });
    document.addEventListener("click", (event) => {
      if (!menu.hidden && !menu.contains(event.target) && !button.contains(event.target)) close(false);
    });
  });
})();
