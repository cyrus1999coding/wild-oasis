import {createContext, useContext, useEffect} from "react";
import {useLocalStorageState} from "../hooks/useLocalStorageState.js";
// 📌 we can use media query instead :
// window.matchMedia( '(prefers-color-scheme: dark)' ).matches
// > true OR false basing user Operating system

// in here we will follow exactly the same recipe that we have learned about :
// 1. Creating a new Context
const DarkModeContext = createContext()

// 2. Create a Component which will be a custom Provider
function DarkModeProvider({children}) {
  // 👇 we could use useState but here; But instead let's actually use that customHook
  // that we created earlier; which is : 🧠 useLocalStorage State
  // const [darkMode, setDarkMode] = useState(false);
  const [isDarkMode, setDarkMode] = useLocalStorageState(window.matchMedia('(prefers-color-scheme: dark)').matches, "isDarkMode");

  useEffect(() => {
    // document.documentElement is exactly the root in the css variables, <html></html>
    if (isDarkMode) {
      document.documentElement.classList.add("dark-mode");
      document.documentElement.classList.remove("light-mode");
    } else {
      document.documentElement.classList.remove("dark-mode");
      document.documentElement.classList.add("light-mode");
    }
  }, [isDarkMode]);

  function toggleDarkMode() {
    setDarkMode(isDark => !isDark);
  }


  return (
    <DarkModeContext.Provider
      value={{isDarkMode, toggleDarkMode}}
    >
      {children}
    </DarkModeContext.Provider>
  )
}

// 3. Create custom hook
function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (context === undefined) throw new Error("useDarkMode Context was used outside of DarkModeProvider");

  return context;
}

export {DarkModeProvider, useDarkMode};