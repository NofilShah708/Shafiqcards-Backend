function openInvitation() {
  const rest = document.getElementById("rest");
  const btn = document.querySelector(".open");
  if (rest) rest.classList.remove("hide");
  if (btn) btn.remove();
}

// Original demo only opened after the button click, so a link like
// .../invite-walima/#events still showed the closed cover.
// This also opens the inner sections when the URL already has #events.
function maybeOpenFromHash() {
  if (location.hash === "#events") openInvitation();
}

document.addEventListener("DOMContentLoaded", maybeOpenFromHash);
window.addEventListener("hashchange", maybeOpenFromHash);
