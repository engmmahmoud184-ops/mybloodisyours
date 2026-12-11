"use strict";

const form = document.getElementById("emergencyRequest");
const button = document.getElementById("sendRequest");
const statusMessage = document.getElementById("requestStatus");

if (window.MyBloodApp) {
  button.disabled = false;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const patient = document.getElementById("patient").value.trim();
    const hospital = document.getElementById("hospital").value.trim();
    const blood = document.getElementById("blood").value;
    const phone = MyBloodApp.cleanPhone(document.getElementById("phone").value);

    if (patient.length < 3 || !hospital || !/^\+?[0-9]{7,15}$/.test(phone)) {
      statusMessage.textContent = "يرجى إدخال اسم المريض والمستشفى ورقم تواصل صالح.";
      return;
    }

    button.disabled = true;
    statusMessage.textContent = "جارٍ إرسال الطلب…";
    try {
      await MyBloodApp.addContactRequest({
        FullName: patient,
        PhoneNumber: phone,
        Email: "",
        RequestType: "General Inquiry",
        Message: JSON.stringify({ type: "UrgentBloodRequest", hospital, bloodType: blood }),
        CreatedAt: new Date().toISOString(),
        Source: "WebsiteV3"
      });
      form.reset();
      statusMessage.textContent = "تم إرسال طلب الحالة الطارئة إلى فريق دمنا واحد.";
    } catch {
      statusMessage.textContent = "تعذّر إرسال الطلب. يرجى المحاولة مجددًا.";
    } finally {
      button.disabled = false;
    }
  });
}
