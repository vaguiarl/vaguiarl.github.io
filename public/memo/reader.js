const message = document.querySelector("#status");
const download = document.querySelector("#download");
const viewer = document.querySelector("#viewer");

async function openMemo() {
  // The fragment stays in the browser. Only encrypted bytes are hosted on the site.
  const fragment = location.hash.slice(1);
  if (!/^[A-Za-z0-9_-]{43}$/.test(fragment)) return;
  message.textContent = "Opening the project memo…";

  try {
    const encoded = fragment.replace(/-/g, "+").replace(/_/g, "/") + "=";
    const bytes = Uint8Array.from(atob(encoded), ch => ch.charCodeAt(0));
    const key = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["decrypt"]);
    const response = await fetch("memo.bin", { credentials: "omit" });
    if (!response.ok) throw new Error("Document unavailable");
    const data = new Uint8Array(await response.arrayBuffer());
    const pdf = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: data.subarray(0, 12) }, key, data.subarray(12)
    );
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
    download.href = url;
    download.hidden = false;
    if (navigator.pdfViewerEnabled === false) {
      message.textContent = "Download the memo to read it with your PDF viewer.";
      return;
    }
    message.hidden = true;
    viewer.src = url;
    viewer.hidden = false;
  } catch {
    message.textContent = "The memo could not be opened. Please check the full link in the letter and try again.";
  }
}

window.addEventListener("hashchange", () => location.reload());
openMemo();
