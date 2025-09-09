// Alertify global (index.html'e eklendiği için window altında)
const AlertService = {
  // Basit alert
  alert(title, message, callback) {
    window.alertify.alert(title, message, () => {
      if (callback) callback();
    });
  },

  // Onay kutusu
  confirm(title, message, onOk, onCancel) {
    window.alertify.confirm(
      title,
      message,
      function () {
        if (onOk) onOk();
      },
      function () {
        if (onCancel) onCancel();
      }
    );
  },

  // Bildirimler
  warn(message) {
    window.alertify.log(message, "warning");
  },
  success(message) {
    window.alertify.success(message);
  },
  error(message) {
    window.alertify.error(message);
  },
  warning(message) {
    window.alertify.log(message, "warning");
  },
  notify(message) {
    window.alertify.log(message);
  },

  // Sürekli açık bildirim
  persistent(message) {
    window.alertify.log(message, "custom", 0);
  },

  // Timeout’lu bildirim
  notifyWithDelay(message, delay = 5) {
    window.alertify.delay(delay).log(message);
    window.alertify.delay(5); // defaulta geri dön
  },

  // Maksimum log sayısı
  setMaxLogs(count) {
    window.alertify.maxLogItems(count);
  },

  // Reset
  reset() {
    window.alertify.reset();
  },
};

// Başlangıçta butonları Türkçeleştir
window.alertify.okBtn("İptal").cancelBtn("Tamam");

export default AlertService;
