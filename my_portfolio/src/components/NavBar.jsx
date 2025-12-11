import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

// YOUR RESUME SETTINGS
const RESUME_FILE_ID = "1ZKANgC-JSaPVMzKcUC2y0Fv3qZVZvVzceuQcdoFY7xw";
const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}/view?usp=sharing`;
const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`;
const RESUME_FILENAME = "Abhishek-Ahirwar.pdf";

const Navbar = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Home", section: "home", type: "scroll" },
    { name: "About", section: "about", type: "scroll" },
    { name: "Projects", section: "projects", type: "scroll" },
    { name: "Contact", section: "contact", type: "scroll" },
    { name: "Resume", type: "resume" },
  ];

  // Scrollspy
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      navItems.forEach((item) => {
        if (item.type === "scroll") {
          const section = document.getElementById(item.section);
          if (section) {
            const { offsetTop, offsetHeight } = section;
            if (
              scrollPosition >= offsetTop &&
              scrollPosition < offsetTop + offsetHeight
            ) {
              setActiveSection(item.section);
            }
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (section) => {
    scrollToSection(section);
    setIsOpen(false);
  };

  // Resume Download + View
  const handleResumeClick = () => {
    window.open(RESUME_VIEW_URL, "_blank");

    const link = document.createElement("a");
    link.href = RESUME_DOWNLOAD_URL;
    link.download = RESUME_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setIsOpen(false);
  };

  return (
    <>
      {/* TOP NAV */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/10 shadow-[0_2px_20px_rgba(255,255,255,0.02)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* LOGO */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            onClick={() => scrollToSection("home")}
            className="cursor-pointer select-none"
          >
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent tracking-tighter drop-shadow">
              {"<AV/>"}
            </div>
          </motion.div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-8 relative">
              {navItems.map((item) =>
                item.type === "scroll" ? (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.section)}
                    className="relative text-sm lg:text-base cursor-pointer font-medium text-gray-300 hover:text-white transition-all duration-300 px-1"
                  >
                    {item.name}

                    {activeSection === item.section && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 bottom-0 w-full h-[2px] bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15]"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 30,
                        }}
                      />
                    )}
                  </button>
                ) : (
                  <button
                    key={item.name}
                    onClick={handleResumeClick}
                    className="relative flex items-center gap-2 text-sm lg:text-base font-medium text-gray-300 hover:text-yellow-300 transition-all duration-300 px-2 py-1 rounded-lg"
                  >
                    {item.name}
                    <Download size={16} className="opacity-70" />
                  </button>
                )
              )}
            </div>
          </div>

          {/* MOBILE MENU ICON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-xl transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* SIDE MENU */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-gradient-to-b from-black via-gray-900 to-black border-l border-white/10 shadow-2xl z-50 lg:hidden flex flex-col"
            >
              {/* MENU ITEMS */}
              <div className="flex-1 flex flex-col justify-center px-6 py-16 sm:px-8 space-y-6">
                {navItems.map((item, index) =>
                  item.type === "scroll" ? (
                    <motion.button
                      key={item.name}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ delay: index * 0.07 }}
                      onClick={() => handleNavClick(item.section)}
                      className="block w-full text-left text-3xl sm:text-4xl font-bold text-gray-300 hover:text-yellow-300 transition-all duration-300 py-3 border-b border-white/10"
                    >
                      {item.name}
                    </motion.button>
                  ) : (
                    <motion.button
                      key={item.name}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ delay: index * 0.07 }}
                      onClick={handleResumeClick}
                      className="flex items-center gap-4 w-full text-left text-3xl sm:text-4xl font-bold text-gray-300 hover:text-yellow-300 transition-all duration-300 py-3 border-b border-white/10"
                    >
                      {item.name}
                      <Download size={28} />
                    </motion.button>
                  )
                )}
              </div>

              {/* CLOSE ICON */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-6 text-gray-400 hover:text-white transition"
              >
                <X size={28} />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
