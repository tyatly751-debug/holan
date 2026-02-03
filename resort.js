let currentZoom = 100;

function zoomIn() {
    if (currentZoom < 200) {
        currentZoom += 5;
        document.body.style.zoom = currentZoom + "%";
    }
}

function zoomOut() {
    if (currentZoom > 5) {
        currentZoom -= 5;
        document.body.style.zoom = currentZoom + "%";
    }
}

// تنبيه عند تغير حجم الشاشة عن التوافق
window.addEventListener('resize', () => {
    alert("تنبيه: الصفحة غير متوافقة مع حجم الشاشة الحالي!");
});
