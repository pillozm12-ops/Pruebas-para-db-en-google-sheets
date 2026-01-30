const WEB_APP_URL = "https://script.google.com/macros/s/AKfycby1KYCMxhnjVXeXufZNC5gj_a84A9Rz8a8UksrGHGLMnNS-rKXKUB2gPHFkb63_gTZA8g/exec";

const form = document.getElementById("form");
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

function setMsg(text, type) {
  msg.textContent = text;
  msg.className = "msg " + (type || "");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  setMsg("");

  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("id").value.trim();
  const color = document.getElementById("color").value.trim();

  if (!name || !id || !color) {
    setMsg("Completa todos los campos.", "err");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Guardando...";

  try {
    const res = await fetch(WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name, id, color })
    });

    const data = await res.json().catch(() => ({}));

    if (data.ok) {
      setMsg("✅ Guardado en Google Sheet.", "ok");
      form.reset();
    } else {
      setMsg("❌ Error: " + (data.error || "No se pudo guardar."), "err");
    }
  } catch (err) {
    setMsg("❌ Error de red: " + String(err), "err");
  } finally {
    btn.disabled = false;
    btn.textContent = "Guardar en Sheet";
  }
});
