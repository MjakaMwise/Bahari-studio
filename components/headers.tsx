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

interface HeadProps {
    title: string;
    content: string;
}  
 const Head = ({title,content}:HeadProps) => {
  return (
    <div className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full  left-0 top-0 z-50">
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
        {/* LEFT TEXT SECTION */}
        <div className="md:w-1/2 text-center md:text-left z-10 mr-50">
          <h1
            className={`${playfair.className} text-6xl md:text-7xl font-semibold leading-tight text-gray-900`}
          >
           {title}
          </h1>

          <p
            className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
          >
           {content}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Head