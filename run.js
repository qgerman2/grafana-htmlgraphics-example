function grafanaVariable(variable) {
  return getTemplateSrv().replace(variable);
}
const values = htmlGraphics.getFieldDisplayValues({ reduceOptions: { calcs: ["last"] } });

// first line
{
  const p = htmlNode.getElementById("h8RFRKqa1mhAhYN9noAl-3");
  const anim = p.querySelector("animate");
  anim.setAttribute("dur", 1 / grafanaVariable("${speed}"));
}
{
  const p = htmlNode.getElementById("metrica1");
  p.innerHTML = grafanaVariable("${speed}");
}

// second line
{
  const value = values[1].display;
  {
    const p = htmlNode.getElementById("metrica2");
    p.innerHTML = value.text + value.suffix;
  }
  {
    const p = htmlNode.getElementById("h8RFRKqa1mhAhYN9noAl-5");
    const anim = p.querySelector("animate");
    anim.setAttribute("dur", 1 / value.numeric / 10);
  }
}
