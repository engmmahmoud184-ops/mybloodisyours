"use strict";

async function loadEmergencyTicker() {
  const query = new URLSearchParams({ orderBy: '"createdAt"', limitToLast: "30" });
  const records = await MyBloodApp.request("/EmergencyRequests.json?" + query);
  const items = document.getElementById("emergencyItems");
  const details = document.getElementById("emergencyDetails");

  Object.values(records || {})
    .filter(record => record?.consent === true && /^\+?[0-9]{7,15}$/.test(record.phone))
    .sort((a, b) => b.createdAt - a.createdAt)
    .forEach(record => {
      const button = document.createElement("button");
      button.type = "button";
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
        document.getElementById("emergencyInfo").textContent =
          "المريض: " + record.patient + " | المستشفى: " + record.hospital +
          " | فئة الدم: " + record.blood;
        const links = document.getElementById("emergencyLinks");
        links.replaceChildren();
        addUrgentContactLink(links, "اتصال", "tel:" + record.phone);
        if (/^[1-9][0-9]{6,14}$/.test(record.whatsapp)) {
          addUrgentContactLink(links, "واتساب", "https://wa.me/" + record.whatsapp);
        }
        details.showModal();
      });
      items.append(button);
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

loadEmergencyTicker().catch(error => console.warn("Emergency requests unavailable:", error.message));
