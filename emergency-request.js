"use strict";

const form = document.getElementById("emergencyRequest");
const button = document.getElementById("sendRequest");
const statusMessage = document.getElementById("requestStatus");
const samePhone = document.getElementById("samePhone");
const whatsappInput = document.getElementById("whatsapp");

samePhone.addEventListener("change", () => {
  whatsappInput.disabled = samePhone.checked;
});

if (window.MyBloodApp) {
  button.disabled = false;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const patient = document.getElementById("patient").value.trim();
    const hospital = document.getElementById("hospital").value.trim();
    const blood = document.getElementById("blood").value;
    const phone = MyBloodApp.cleanPhone(document.getElementById("phone").value);
    const whatsappRaw = samePhone.checked ? phone : whatsappInput.value.trim();
    const cleanWhatsApp = MyBloodApp.cleanPhone(whatsappRaw);
    const whatsapp = !whatsappRaw ? ""
      : cleanWhatsApp.startsWith("+") ? cleanWhatsApp.slice(1)
      : cleanWhatsApp.startsWith("00") ? cleanWhatsApp.slice(2)
      : MyBloodApp.normalizeLebanonPhone(cleanWhatsApp);

    if (patient.length < 3 || !hospital || !/^\+?[0-9]{7,15}$/.test(phone)) {
      statusMessage.textContent = "يرجى إدخال اسم المريض والمستشفى ورقم تواصل صالح.";
      return;
    }
    if (whatsappRaw && (!/^\+?[0-9]{7,15}$/.test(MyBloodApp.cleanPhone(whatsappRaw)) ||
        !/^[1-9][0-9]{6,14}$/.test(whatsapp))) {
      statusMessage.textContent = "يرجى إدخال رقم واتساب صالح أو تركه فارغًا.";
      return;
    }

    button.disabled = true;
    statusMessage.textContent = "جارٍ إرسال الطلب…";
    try {
      const result = await MyBloodApp.request("/EmergencyRequests.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient, hospital, blood, phone, whatsapp,
          consent: true,
          createdAt: { ".sv": "timestamp" }
        })
      });
      form.reset();
      whatsappInput.disabled = false;
      statusMessage.textContent = "تم نشر الحالة. ";
      const link = document.createElement("a");
      link.href = "emergencies.html#" + encodeURIComponent(result.name);
      link.textContent = "افتح البطاقة وشاركها على واتساب";
      statusMessage.append(link);
    } catch {
      statusMessage.textContent = "تعذّر إرسال الطلب. يرجى المحاولة مجددًا.";
    } finally {
      button.disabled = false;
    }
  });
}
