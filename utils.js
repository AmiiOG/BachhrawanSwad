// Chhote helpers jo purane code ke bugs theek karte hain.

// HTML escape: innerHTML me user ka text daalne se pehle HAMESHA esc() lagao (XSS se bachav).
export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// 1234.5 -> "₹1,234.50"
export function inr(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Aaj ki tareekh, locale se independent: "2026-11-24"
export function dateKey(d = new Date()) {
  const p = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// WhatsApp link, text sahi encode hokar (& # jaise characters se message nahi katega)
export function whatsappLink(number, text = "") {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// UPI link: amount hamesha 2 decimal, saath me naam aur note (kuch apps bina inke fail ho jaate hain)
export function upiLink({ pa, pn, am, tn }) {
  const q = new URLSearchParams({
    pa,
    pn,
    am: Number(am).toFixed(2),
    cu: "INR",
    tn: tn || ""
  });
  return "upi://pay?" + q.toString();
}

// Chhota message (alert ki jagah)
export function toast(message, ms = 2500) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.setAttribute("role", "status");
    el.style.cssText =
      "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2b1a12;color:#fff4e0;" +
      "padding:12px 20px;border-radius:12px;font:600 15px Nunito,system-ui,sans-serif;z-index:99999;" +
      "box-shadow:0 8px 24px rgba(0,0,0,.3);max-width:90vw;text-align:center";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.style.display = "block";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.style.display = "none"), ms);
}
