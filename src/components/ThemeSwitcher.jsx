import React, { useState, useEffect } from "react";
import { Palette } from "lucide-react";

const coloredThemes = [
  "cupcake", "bumblebee", "emerald", "corporate", 
  "synthwave", "retro", "cyberpunk", "valentine", "halloween", "garden",
  "forest", "aqua", "lofi", "pastel", "fantasy", "wireframe", "black",
  "luxury", "dracula", "cmyk", "autumn", "business", "acid", "lemonade",
  "night", "coffee", "winter", "dim", "nord", "sunset"
];

export const ThemeSwitcher = () => {
  const [currentTheme, setCurrentTheme] = useState("light");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setCurrentTheme(savedTheme);
  }, []);

  const changeTheme = (theme) => {
    setCurrentTheme(theme);
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    
    // Trigger custom event for same-tab updates
    window.dispatchEvent(new Event('themeChanged'));
    
    // Don't close dropdown immediately to allow for theme preview
    setTimeout(() => setIsOpen(false), 100);
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="dropdown dropdown-end relative">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle btn-sm"
        onClick={toggleDropdown}
        title="Choose theme"
      >
        <Palette className="h-5 w-5" />
      </div>
      {isOpen && (
        <div 
          className="dropdown-content absolute top-full right-0 z-[100] p-2 shadow-2xl bg-base-100 border border-base-300 rounded-box w-52 max-h-96 overflow-y-auto mt-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 gap-2 p-2">
            {coloredThemes.map((theme) => (
              <div
                key={theme}
                className="outline-base-content overflow-hidden rounded-lg border border-base-300 cursor-pointer hover:border-primary transition-colors"
                data-theme={theme}
                onClick={() => changeTheme(theme)}
              >
                <div className="bg-base-100 text-base-content w-full font-sans p-2">
                  <div className="flex items-center justify-between">
                    <div className="flex-grow text-sm font-bold capitalize">
                      {theme}
                    </div>
                    <div className="flex flex-shrink-0 flex-wrap gap-1">
                      <div className="bg-primary w-3 h-3 rounded-full"></div>
                      <div className="bg-secondary w-3 h-3 rounded-full"></div>
                      <div className="bg-accent w-3 h-3 rounded-full"></div>
                      <div className="bg-neutral w-3 h-3 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
