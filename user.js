window.VN_USER = {
  init() {
    const dialog = document.getElementById("dialog");
    const choices = document.getElementById("choices");
    let touchedDialog = false;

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

