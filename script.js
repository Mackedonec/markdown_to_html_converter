const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let md = markdownInput.value;

  md = md
    .replace(/^\s*(#{1})\s+(.+)$/gm, "<h1>$2</h1>")
    .replace(/^\s*(#{2})\s+(.+)$/gm, "<h2>$2</h2>")
    .replace(/^\s*(#{3})\s+(.+)$/gm, "<h3>$2</h3>")
    .replace(/^\s*(#{4})\s+(.+)$/gm, "<h4>$2</h4>")
    .replace(/^\s*(#{5})\s+(.+)$/gm, "<h5>$2</h5>")
    .replace(/^\s*(#{6})\s+(.+)$/gm, "<h6>$2</h6>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/!\[([^\]]+)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/^\s*>\s+(.+)$/gm, "<blockquote>$1</blockquote>");

  htmlOutput.textContent = md;
  preview.innerHTML = md;

  return md;
}

markdownInput.addEventListener("input", convertMarkdown);
