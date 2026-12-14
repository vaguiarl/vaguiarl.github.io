const message = document.querySelector("#status");
const download = document.querySelector("#download");
const viewer = document.querySelector("#viewer");

async function readFile(name, key) {
  const response = await fetch(name, { credentials: "omit" });
  if (!response.ok) throw new Error("Document unavailable");
  const data = new Uint8Array(await response.arrayBuffer());
  const iv = data.subarray(0, 12);
  return crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data.subarray(12));
}

async function displayPage(number, key) {
  const bytes = await readFile(`page-${number}.bin`, key);
  const page = JSON.parse(new TextDecoder().decode(bytes));
  const image = new Image();
  image.alt = `Page ${number} of 6`;
  image.src = "data:image/webp;base64," + page.image;
  await image.decode();
  const transcript = document.createElement("div");
  transcript.className = "transcript";
  transcript.textContent = page.text;
  viewer.append(image, transcript);
}

async function openMemo() {
  // The fragment stays in the browser. Only encrypted bytes are hosted on the site.
  const fragment = location.hash.slice(1);
  if (!/^[A-Za-z0-9_-]{43}$/.test(fragment)) return;
  message.textContent = "Opening the project memo…";

  try {
    const encoded = fragment.replace(/-/g, "+").replace(/_/g, "/") + "=";
    const bytes = Uint8Array.from(atob(encoded), ch => ch.charCodeAt(0));
    const key = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["decrypt"]);
    const pdf = await readFile("memo.bin", key);
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
    download.href = url;
    download.hidden = false;
    for (let number = 1; number <= 6; number++) {
      await displayPage(number, key);
      message.hidden = true;
    }
  } catch {
    message.hidden = false;
    message.textContent = download.hidden
      ? "The memo could not be opened. Please check the full link in the letter and try again."
      : "The preview could not load completely. Download the PDF to read all six pages.";
  }
}

window.addEventListener("hashchange", () => location.reload());
openMemo();
