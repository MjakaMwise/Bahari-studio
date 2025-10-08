import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";
import { motion } from "framer-motion";

// 🎨 Import Fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const Header1 = ({}) => {
  return (
    <div className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full  left-0 top-0 z-50">
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
        {/* LEFT TEXT SECTION */}
        <div className="md:w-1/2 text-center md:text-left z-10 mr-50">
          <p
            className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
          >
            Bahari Studios
          </p>
          <h1
            className={`${playfair.className} text-6xl md:text-7xl font-semibold leading-tight text-gray-900`}
          >
            The Creative
            <br />
            Process
          </h1>

          <p
            className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
          >
            At the core of the studio is a sketching and consulting practice
            where ideas are translated into custom drawings, design concepts and
            prototypes. Through this process, Bahari Studio collaborates with
            clients to visualize and bring to life creative concepts that merge
            heritage and contemporary design.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Header1;
