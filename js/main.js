// Adds click-and-drag scrolling to the horizontal card rails so the
// projects/experience sections work with a mouse, not just touch/trackpad.
document.querySelectorAll(".rail").forEach((rail) => {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let moved = false;

  rail.addEventListener("mousedown", (e) => {
    isDown = true;
    moved = false;
    startX = e.pageX - rail.offsetLeft;
    scrollLeft = rail.scrollLeft;
    rail.style.cursor = "grabbing";
  });

  ["mouseleave", "mouseup"].forEach((evt) =>
    rail.addEventListener(evt, () => {
      isDown = false;
      rail.style.cursor = "";
    })
  );

  rail.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - rail.offsetLeft;
    const walk = x - startX;
    if (Math.abs(walk) > 6) moved = true;
    rail.scrollLeft = scrollLeft - walk;
  });

  // Prevent a click firing (and navigating) right after a drag.
  rail.addEventListener(
    "click",
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );
});
