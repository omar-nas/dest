export const toggleLanguageHandler = (currentLang, setLang) => {
  const newLang = currentLang === "EN" ? "AR" : "EN";
  setLang(newLang);

  // ✅ تغيير اتجاه الصفحة
  if (newLang === "AR") {
    document.body.setAttribute("dir", "rtl");
  } else {
    document.body.setAttribute("dir", "ltr");
  }
};
