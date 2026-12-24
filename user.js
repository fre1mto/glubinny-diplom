window.VN_USER = {
  init() {
    // Ночная подсветка действует только на фон и портрет, не затрагивая диалоги.
    const light = document.createElement("div");
    light.innerHTML = `
      <svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <defs>
          <filter id="reef-night" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <!-- Выделяем воду по преобладанию синего. Тёплые лампы остаются видимыми. -->
            <feColorMatrix in="SourceGraphic" result="water" values="
              0 0 0 0 0
              0 0 0 0 0
              0 0 0 0 0
              -3 0 3 0 0.12"/>
            <feColorMatrix in="SourceGraphic" result="room" values="
              .78 0 0 0 0
              0 .82 0 0 0
              0 0 .9 0 0
              0 0 0 1 0"/>
            <feColorMatrix in="SourceGraphic" result="deep" values="
              .13 0 0 0 0
              0 .21 0 0 .015
              0 0 .34 0 .04
              0 0 0 1 0"/>
            <feComposite in="deep" in2="water" operator="in" result="sea"/>
            <feComposite in="sea" in2="room" operator="over"/>
          </filter>
          <filter id="reef-cool" color-interpolation-filters="sRGB">
            <feColorMatrix values="
              .65 .12 .06 0 0
              .04 .86 .05 0 .005
              .12 .08 .86 0 .02
              0 0 0 1 0"/>
          </filter>
        </defs>
      </svg>
      <style>
        #bgLayer:is([src$="/classroom.webp"], [src$="/control.webp"], [src$="/corridor.webp"],
          [src$="/lab.webp"], [src$="/reserve.webp"], [src$="/dock.webp"], [src$="/observatory.webp"]) {
          filter: url(#reef-night);
        }
        #bgLayer:not([src$="/hearing.webp"]):not([src$="/cafe.webp"]) ~ #charFrame {
          filter: url(#reef-cool);
        }
        #textBox.endingResult {
          white-space: normal;
          border-inline-start: 0.18em solid #e5b978;
          padding-inline-start: 0.7em;
        }
        .endingResultTitle {
          display: block;
          color: #e5b978;
          font-weight: 700;
        }
        .endingResultMetric {
          display: block;
          margin-top: 0.35em;
          padding-bottom: 0.3em;
          background: linear-gradient(to right, #9ce7e1 var(--result-fill), #53646c 0)
            left bottom / 100% 0.18em no-repeat;
        }
        .proofCounter {
          display: inline-block;
          white-space: nowrap;
          padding-bottom: 0.2em;
          background: linear-gradient(to right, #9ce7e1 var(--proof-fill), #53646c 0)
            left bottom / 100% 0.18em no-repeat padding-box;
        }
      </style>`;
    document.body.appendChild(light);

    const dialog = document.getElementById("dialog");
    const choices = document.getElementById("choices");
    // Подчёркиваем долю найденных фактов в готовом заголовке, не ведя второй счётчик.
    function showProofCounter() {
      const title = choices.querySelector(".choiceTitle");
      if (!title || title.querySelector(".proofCounter")) return;
      const match = /Факты (\d+)\/(\d+)$/.exec(title.textContent);
      if (!match || Number(match[2]) === 0) return;
      const counter = document.createElement("span");
      counter.className = "proofCounter";
      counter.textContent = match[0];
      const percent = Math.min(100, 100 * Number(match[1]) / Number(match[2]));
      counter.style.setProperty("--proof-fill", percent + "%");
      const prefix = title.textContent.slice(0, match.index);
      const stats = /^Доверие (\d+%) · Экология (\d+%) · $/.exec(prefix);
      if (stats) {
        title.replaceChildren("Доверие команды " + stats[1] + " · Забота о рифе " + stats[2] + " · ", counter);
        title.title = "Доверие отражает отношения в команде. Забота о рифе показывает, насколько решения учитывают его состояние.";
      } else {
        title.replaceChildren(prefix, counter);
      }
    }
    new MutationObserver(showProofCounter).observe(choices, { childList: true });
    showProofCounter();

    // В финале показываем три шкалы по значениям из самой итоговой реплики.
    // Данные сюжета и условия концовок не меняются.
    const endingText = document.getElementById("textBox");
    function showEndingResult() {
      const match = /^(Итог:) (доверие (\d+)%), (экологическая ответственность (\d+)%), (подтверждённые факты (\d+)\/(\d+))\.$/.exec(endingText.textContent);
      const isResult = Boolean(match && Number(match[8]) > 0);
      endingText.classList.toggle("endingResult", isResult);
      if (!isResult || endingText.querySelector(".endingResultTitle")) return;
      const title = document.createElement("span");
      title.className = "endingResultTitle";
      title.textContent = match[1];
      function metric(label, value, max, punctuation) {
        const row = document.createElement("span");
        row.className = "endingResultMetric";
        row.textContent = label + punctuation;
        row.style.setProperty("--result-fill", Math.min(100, 100 * value / max) + "%");
        return row;
      }
      endingText.replaceChildren(title, " ",
        metric(match[2], Number(match[3]), 100, ","), " ",
        metric(match[4], Number(match[5]), 100, ","), " ",
        metric(match[6], Number(match[7]), Number(match[8]), "."));
    }
    new MutationObserver(showEndingResult).observe(endingText, { childList: true });
    showEndingResult();

    let touchedDialog = false;

    // Стрелки меняют фокус, а выбор по-прежнему подтверждается Enter или пробелом.
    choices.addEventListener("keydown", (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;

      const buttons = Array.from(choices.querySelectorAll(".choiceList button.choiceBtn:not(:disabled)"));
      const current = buttons.indexOf(event.target);
      if (current < 0) return;

      let next = current;
      if (event.key === "ArrowDown") next = Math.min(current + 1, buttons.length - 1);
      if (event.key === "ArrowUp") next = Math.max(current - 1, 0);
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      event.preventDefault();
      buttons[next].focus();
    });

    // Не сбрасываем прохождение, если игрок случайно нажал на перезапуск.
    document.getElementById("btnRestart").addEventListener("click", (event) => {
      const message = document.documentElement.lang === "en"
        ? "Start a new game? Your current progress will be lost."
        : "Начать новую игру? Текущий прогресс будет потерян.";
      if (!window.confirm(message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);

    document.addEventListener("pointerdown", (event) => {
      if (event.isPrimary) {
        touchedDialog = event.pointerType === "touch" && dialog.contains(event.target);
      }
    }, true);

    document.addEventListener("pointercancel", (event) => {
      if (event.isPrimary) touchedDialog = false;
    }, true);

    document.addEventListener("click", (event) => {
      // On touch, the dialog can open a menu before the browser dispatches its click.
      const clickedNewChoice = touchedDialog && event.detail > 0 &&
        choices.contains(event.target) && event.target.closest("button.choiceBtn");
      touchedDialog = false;

      if (clickedNewChoice) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  }
};

