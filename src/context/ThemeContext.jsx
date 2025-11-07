import { createContext, useContext, useState, useEffect } from "react";

// إنشاء السياق
const ThemeContext = createContext();

// مزود (Provider) لتغليف كل التطبيق
export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    // يحفظ الاختيار في localStorage
    return localStorage.getItem("darkMode") === "true";
  });

  // تحديث body و localStorage عند التبديل
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook مخصص للوصول للوضع الليلي بسهولة
export function useTheme() {
  return useContext(ThemeContext);
}
