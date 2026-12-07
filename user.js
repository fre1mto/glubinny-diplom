window.VN_USER = {
  init() {
    const dialog = document.getElementById("dialog");
    const choices = document.getElementById("choices");
    let touchedDialog = false;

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

