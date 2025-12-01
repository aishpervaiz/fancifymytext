// Initial test
// alert("Hello, world!");

// Makes the text bigger
function makeBigger() {
  alert("Hello, world!");
  const textArea = document.getElementById("textInput");
  textArea.style.fontSize = "24pt";
}

// Applies FancyShmancy styles
function fancyText() {
  alert("FancyShmancy selected!");
  const textArea = document.getElementById("textInput");
  if (document.getElementById("fancy").checked) {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  }
}

// Applies BoringBetty styles
function boringText() {
  alert("BoringBetty selected!");
  const textArea = document.getElementById("textInput");
  if (document.getElementById("boring").checked) {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

// Uppercases and adds "-Moo" to the last word of each sentence
function mooText() {
  const textArea = document.getElementById("textInput");
  let text = textArea.value.toUpperCase();

  // Add "-Moo" at the end of each sentence
  let sentences = text.split(".");
  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].trim() + "-Moo";
  }
  text = sentences.join(". ");

  textArea.value = text;
}
