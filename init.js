// Add id to all divs
htmlNode.querySelectorAll("div").forEach((el) => {
  el.id = el.innerHTML;
});

// Add animation element to svg paths
htmlNode.querySelectorAll("path").forEach((el) => {
  const anim = document.createElementNS("http://www.w3.org/2000/svg", "animate");
  anim.setAttribute("attributeName", "stroke-dashoffset");
  anim.setAttribute("from", "0");
  anim.setAttribute("to", "-16");
  anim.setAttribute("dur", "0");
  anim.setAttribute("repeatCount", "indefinite");
  el.appendChild(anim);
});

// Set the id of path elements to that of its <g> parents
htmlNode.querySelectorAll("g").forEach((parent) => {
  if (!parent.getAttribute("data-cell-id")) {
    return;
  }
  parent.querySelectorAll("g > path").forEach((path) => {
    path.id = parent.getAttribute("data-cell-id");
  });
});
