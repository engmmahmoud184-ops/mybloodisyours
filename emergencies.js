import { activeRequests } from "./emergency-ticker.js?v=6";
import QRCode from "./qr.js";

const list = document.querySelector("#cases");
const notice = document.querySelector("#notice");
const logo = new Image();
logo.src = "assets/logo-192.png";
const registration = "https://mybloodisyours.com/add-yourself.html";
const beirut = new Intl.DateTimeFormat("ar-LB-u-nu-latn", {
  timeZone: "Asia/Beirut", day:"numeric", month:"long", hour:"numeric", minute:"2-digit"
});

function poster(r, contact, label, number, expiry) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  const ctx = canvas.getContext("2d");
  const navy = "#102d52", red = "#b20e37", green = "#087654";
  function font(size) { ctx.font = "bold " + size + "px Arial, sans-serif"; }
  function lines(value, size) {
    font(size);
    const rows = [""];
    for (const word of value.trim().split(/\s+/)) {
      let row = rows.pop();
      const next = (row + " " + word).trim();
      if (ctx.measureText(next).width <= 920) { rows.push(next); continue; }
      if (row) rows.push(row);
      row = "";
      for (const ch of word) {
        if (ctx.measureText(row + ch).width > 920) { rows.push(row); row = ""; }
        row += ch;
      }
      rows.push(row);
    }
    return rows;
  }
  const patient = lines(r.patient, 64), hospital = lines(r.hospital, 53);
  const y = 622 + patient.length * 84 + hospital.length * 72;
  canvas.height = y + 486;
  function box(x, top, w, h, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, top, w, h, radius);
    ctx.fill();
  }
  function print(value, x, top, size, color, dir = "rtl", width = 950) {
    font(size);
    ctx.direction = dir;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(value, x, top, width);
  }
  box(0,0,1080,canvas.height,0,"white");
  if (logo.naturalWidth) ctx.drawImage(logo,902,32,118,118);
  print("دمنا واحد",742,67,64,navy);
  print("MY BLOOD IS YOURS",742,125,24,red,"ltr");
  print("mybloodisyours.com",272,92,42,navy,"ltr");
  const gradient = ctx.createLinearGradient(0,180,1080,430);
  gradient.addColorStop(0,"#900d35");
  gradient.addColorStop(1,"#df2044");
  box(0,180,1080,240,0,gradient);
  box(55,207,324,186,38,"white");
  print(r.blood,217,310,130,red,"ltr",294);
  print("نداء عاجل للتبرّع بالدم",720,272,64,"white");
  print("فئة الدم المطلوبة",720,354,44,"#ffe6ec");
  print("اسم المريض",540,481,38,red);
  patient.forEach((s,i) => print(s,540,555+i*84,64,navy));
  print("المستشفى",540,558+patient.length*84,38,red);
  hospital.forEach((s,i) => print(s,540,624+patient.length*84+i*72,53,navy));
  box(44,y+5,992,213,36,"#e5f7f0");
  const qr = new QRCode(0,0);
  qr.addData(contact);
  qr.make();
  const unit = Math.floor(202 / (qr.modules.length+8));
  const offset = Math.round(qr.modules.length*unit/2);
  box(62,y+10,202,202,16,"white");
  ctx.fillStyle = navy;
  qr.modules.forEach((row,i) => row.forEach((dark,j) => {
    if (dark) ctx.fillRect(163-offset+j*unit,y+111-offset+i*unit,unit,unit);
  }));
  print(label,640,y+68,51,green);
  print(number,640,y+154,58,navy,"ltr",690);
  print("ينتهي النداء في " + expiry + " بتوقيت بيروت",540,y+272,35,navy);
  box(0,y+328,1080,158,0,navy);
  print("سجّل فئة دمك اليوم، يمكن بكرا يحتاجوك",540,y+379,46,"white");
  print("mybloodisyours.com/add-yourself.html",540,y+446,37,"#ffccd6","ltr");
  return canvas;
}

function render(r) {
  const article = document.querySelector("#card").content.firstElementChild.cloneNode(true);
  const get = selector => article.querySelector(selector);
  const hasWA = /^[1-9][0-9]{6,14}$/.test(r.whatsapp);
  const contact = hasWA ? "https://wa.me/" + r.whatsapp : "tel:" + r.phone;
  const label = hasWA ? "تواصل عبر واتساب" : "اتصل للتبرّع";
  const expiry = beirut.format(r.expiresAt);
  const message = [
    "🩸 *دمنا واحد | نداء عاجل للتبرّع بالدم*",
    "فئة الدم المطلوبة: *⁦" + r.blood + "⁩*",
    "المريض: " + r.patient,
    "المستشفى: " + r.hospital,
    "للاتصال: ⁦" + r.phone + "⁩",
    ...(hasWA ? ["واتساب 👇", contact] : []),
    "ينتهي النداء في " + expiry + " بتوقيت بيروت",
    "", "❤️ *سجّل فئة دمك اليوم، يمكن بكرا يحتاجوك*",
    registration
  ].join("\n");
  const number = hasWA ? "+" + r.whatsapp : r.phone;
  const canvas = poster(r,contact,label,number,expiry);
  article.id = r.id;
  get(".poster").style.setProperty("--cta", 15800 / canvas.height + "%");
  get(".contact").href = contact;
  get("img").alt = [label,r.blood,r.patient,r.hospital,number,expiry].join("، ");
  get("img").style.aspectRatio = canvas.width + "/" + canvas.height;
  get(".save").disabled = true;
  const png = new Promise(resolve => canvas.toBlob(resolve));
  png.then(blob => {
    if (blob && article.isConnected) {
      get("img").src = URL.createObjectURL(blob);
      get(".save").disabled = false;
      get(".copy").disabled = false;
    }
  });
  const call = get(".call");
  call.textContent = "☎ " + r.phone;
  call.href = "tel:" + r.phone;
  get(".send").href = "https://wa.me/?text=" + encodeURIComponent(message);
  const feedback = get(".feedback");
  function download() {
    const a = document.createElement("a");
    a.href = get("img").src;
    a.download = "mybloodisyours.png";
    a.click();
    feedback.textContent = "بدأ تنزيل البطاقة. أرفق النص معها لتظهر روابط التواصل والتسجيل.";
    showMessage();
  }
  function showMessage(expanded = false) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "عرض النص إذا ظهرَت الصورة وحدها";
    const field = document.createElement("textarea");
    field.readOnly = true;
    field.value = message;
    field.dir = "rtl";
    field.onfocus = () => field.select();
    details.append(summary, field);
    details.open = expanded;
    feedback.append(details);
    if (expanded) field.select();
  }
  // Rich editors can paste both together. Other apps choose PNG or plain text.
  async function richCard() {
    const reader = new FileReader();
    const image = document.createElement("img");
    image.src = await new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      png.then(blob => reader.readAsDataURL(blob));
    });
    image.width = 420;
    const caption = document.createElement("div");
    caption.dir = "rtl";
    for (const line of message.split("\n")) {
      caption.append(line, document.createElement("br"));
    }
    return new Blob([image.outerHTML, caption.outerHTML], {type:"text/html"});
  }
  get(".save").onclick = download;
  get(".copy").onclick = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        "image/png": png,
        "text/plain": new Blob([message], {type:"text/plain"}),
        "text/html": richCard()
      })]);
      feedback.textContent = "نُسخت البطاقة والنص معًا. بعض التطبيقات تلصق واحدًا منهما فقط.";
      showMessage();
    } catch {
      download();
      try {
        await navigator.clipboard.writeText(message);
        feedback.textContent = "تعذّر النسخ معًا. نُسخ النص وبدأ تنزيل البطاقة.";
      } catch {
        feedback.textContent = "بدأ تنزيل البطاقة. انسخ النص المحدّد يدويًا.";
        showMessage(true);
      }
    }
  };
  png.then(blob => {
    if (!blob || !navigator.canShare) return;
    const file = new File([blob], "mybloodisyours.png", {type:"image/png"});
    const payload = {files:[file], text:message};
    if (!navigator.canShare(payload)) return;
    const share = document.createElement("button");
    share.className = "share-image";
    share.textContent = "مشاركة الصورة مع النص";
    share.onclick = async () => {
      try {
        await navigator.share(payload);
      } catch (error) {
        if (error.name !== "AbortError") download();
      }
    };
    get(".tools").append(share);
  });
  list.append(article);
  setTimeout(() => {
    URL.revokeObjectURL(get("img").src);
    article.remove();
    if (!list.children.length) notice.textContent = "لا توجد حالات طارئة حاليًا.";
  }, Math.max(0, r.expiresAt - Date.now()));
}

async function load() {
  try {
    const [records] = await Promise.all([activeRequests(),logo.decode().catch(() => {})]);
    notice.textContent = records.length ? "" : "لا توجد حالات طارئة حاليًا.";
    records.forEach(render);
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target && list.contains(target)) target.scrollIntoView();
      else notice.textContent = "هذه الحالة لم تعد متاحة. تظهر هنا أحدث النداءات فقط.";
    }
  } catch {
    list.replaceChildren();
    notice.textContent = "تعذّر عرض الحالات. ";
    const retry = document.createElement("button");
    retry.textContent = "حاول مجددًا";
    retry.onclick = load;
    notice.append(retry);
  }
}
load();
