import React, { useMemo } from "react";
import profileImage from "../assets/profile.jpg";
import { motion } from "framer-motion";

// Google Drive Resume
const RESUME_FILE_ID = "1ZKANgC-JSaPVMzKcUC2y0Fv3qZVZvVzceuQcdoFY7xw";
const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}/view?usp=sharing`;
const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`;
const RESUME_FILENAME = "Abhishek-Ahirwar.pdf";

const Home = () => {
  // Background bubbles
  const bubbles = useMemo(() => {
    return [...Array(12)].map((_, i) => ({
      id: i,
      size: 40 + Math.random() * 70,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * 10,
      left: Math.random() * 100,
    }));
  }, []);

  const handleResumeClick = (e) => {
    e.preventDefault();
    window.open(RESUME_VIEW_URL, "_blank");

    const link = document.createElement("a");
    link.href = RESUME_DOWNLOAD_URL;
    link.download = RESUME_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="relative z-10 flex items-center justify-center min-h-screen px-6 md:px-10 lg:px-16 py-20 overflow-hidden">
      {/* Floating bubbles */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className="absolute rounded-full"
            style={{
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              left: `${bubble.left}%`,
              bottom: `-150px`,
              background: "rgba(200, 200, 200, 0.09)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0px 8px 25px rgba(0,0,0,0.25)",
              animation: `float ${bubble.duration}s linear infinite`,
              animationDelay: `${bubble.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto w-full">
        {/* ================= MOBILE ================= */}
        <div className="block md:hidden text-center space-y-6 mt-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto"
          >
            <div className="relative group inline-block">
              <div className="absolute -inset-3 bg-white/10 rounded-full blur-2xl opacity-60 group-hover:opacity-90 transition duration-700"></div>

              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-gray-800 shadow-xl">
                <img
                  src={profileImage}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  alt="Profile"
                />
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 font-medium text-sm tracking-widest"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-white"
          >
            Abhishek Ahirwar
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 italic text-sm"
          >
            Turning Ideas into Code
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-3 pt-4"
          >
            <a
              href="#projects"
              className="px-4 py-2 bg-gray-800 text-white rounded-full border border-gray-700
              hover:bg-gray-700 transition shadow"
            >
              Projects
            </a>

            <a
              href="#"
              onClick={handleResumeClick}
              className="px-4 py-2 border border-gray-500 text-gray-300 rounded-full 
              hover:bg-white/10 hover:text-white transition"
            >
              Resume
            </a>
          </motion.div>
        </div>

        {/* ================= DESKTOP ================= */}
        <div className="hidden md:grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="space-y-8"
          >
            <p className="text-gray-400 text-xl">Hello, I'm</p>

            <h1 className="text-6xl lg:text-7xl font-bold text-white">
              Abhishek Ahirwar
            </h1>

            <p className="text-3xl text-gray-400 italic">
              Turning Ideas into Code
            </p>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
              A MERN stack developer crafting fast, scalable and beautifully
              structured applications with clean code.
            </p>

            <div className="flex gap-6 pt-6">
              <a
                href="#projects"
                className="px-6 py-3 bg-gray-800 text-white border border-gray-700
                rounded-full hover:bg-gray-700 transition shadow"
              >
                View Projects
              </a>

              <button
                onClick={handleResumeClick}
                className="px-6 py-3 border-2 border-gray-500 text-gray-300 rounded-full 
                hover:bg-white/10 hover:text-white transition"
              >
                Resume
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-10 bg-white/10 rounded-full blur-3xl opacity-50"></div>

              <div className="relative w-80 h-80 rounded-full overflow-hidden border-8 border-gray-800 shadow-2xl">
                <img
                  src={profileImage}
                  className="w-full h-full object-cover block rounded-full group-hover:scale-110 transition duration-700"
                  alt="Profile"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.25;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
};

export default Home;
