
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let packageType = document.getElementById("package").value;
    let message = document.getElementById("message");

    // التحقق من البريد الإلكتروني
    if (!email.includes("@")) {
        message.style.color = "red";
        message.textContent = "❌ البريد الإلكتروني يجب أن يحتوي على الرمز @";
        return;
    }

    // التحقق من رقم الهاتف (أرقام فقط)
    if (!/^[0-9]+$/.test(phone)) {
        message.style.color = "red";
        message.textContent = "❌ رقم الهاتف يجب أن يحتوي على أرقام فقط";
        return;
    }

    // التحقق من اختيار الحزمة
    if (packageType === "") {
        message.style.color = "red";
        message.textContent = "❌ يرجى اختيار نوع الحزمة";
        return;
    }

    // رسالة تأكيد الحجز
    message.style.color = "green";
    message.textContent = "✅ هل أنت متأكد من تأكيد الحجز؟ تم تنفيذ الحجز بنجاح.";
});
