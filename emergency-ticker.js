"use strict";

const emergencyLifetimeMs = 24 * 60 * 60 * 1000;

export async function activeRequests() {
  const query = new URLSearchParams({ orderBy: '"createdAt"', limitToLast: "30" });
  const response = await fetch(
    "https://lebanonbloodcategoryproject.firebaseio.com/EmergencyRequests.json?" + query,
    { cache: "no-store", signal: AbortSignal.timeout(15000) }
  );
  if (!response.ok) throw new Error("Firebase HTTP " + response.status);
  const records = await response.json();
  return Object.entries(records || {})
    .map(([id, data]) => ({ ...data, id, expiresAt: data.createdAt + emergencyLifetimeMs }))
    .filter(record => record?.consent === true &&
      typeof record.patient === "string" && typeof record.hospital === "string" &&
      /^(A|B|AB|O)[+-]$/.test(record.blood) &&
      Number.isFinite(record.createdAt) &&
      record.expiresAt > Date.now() &&
      /^\+?[0-9]{7,15}$/.test(record.phone))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export async function loadEmergencyTicker() {
  const items = document.getElementById("emergencyItems");
  const details = document.getElementById("emergencyDetails");
  (await activeRequests()).forEach(record => {
      const button = document.createElement("button");
      button.type = "button";
      const expiresAt = record.createdAt + emergencyLifetimeMs;
      button.append("حالة طارئة: المريض " + record.patient + " بحاجة إلى دم من فئة ");
      for (const [value, suffix] of [
        [record.blood, " في مستشفى " + record.hospital + ". للتبرع والتواصل: "],
        [record.phone, ""]
      ]) {
        const part = document.createElement("bdi");
        part.dir = "ltr";
        part.textContent = value;
        button.append(part, suffix);
      }
      button.addEventListener("click", () => {
        if (Date.now() >= expiresAt) return;
        details.dataset.expiresAt = String(expiresAt);
        document.getElementById("emergencyInfo").textContent =
          "المريض: " + record.patient + " | المستشفى: " + record.hospital +
          " | فئة الدم: " + record.blood;
        const links = document.getElementById("emergencyLinks");
        links.replaceChildren();
        addUrgentContactLink(links, "عرض البطاقة ومشاركتها", "emergencies.html#" + encodeURIComponent(record.id));
        addUrgentContactLink(links, "اتصال", "tel:" + record.phone);
        if (/^[1-9][0-9]{6,14}$/.test(record.whatsapp)) {
          addUrgentContactLink(links, "واتساب", "https://wa.me/" + record.whatsapp);
        }
        details.showModal();
      });
      items.append(button);
      window.setTimeout(() => {
        button.remove();
        if (details.open && details.dataset.expiresAt === String(expiresAt)) {
          details.close();
        }
        document.getElementById("emergencyTicker").hidden = !items.children.length;
      }, Math.max(0, expiresAt - Date.now()));
    });

  document.getElementById("emergencyTicker").hidden = !items.children.length;
}

function addUrgentContactLink(container, label, url) {
  const link = document.createElement("a");
  link.className = "btn btn-primary";
  link.href = url;
  link.textContent = label;
  container.append(link);
}
