import { playfair, inter } from "@/app/fonts";
import { motion } from "framer-motion";
const Header1 = ({}) => {
  return (
    <div className="max-w-7xl relative mx-auto py-20 md:py-40 md:px-4 w-full  left-0 top-0 z-10">
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
        {/* LEFT TEXT SECTION */}
        <div className="md:w-1/2 text-center md:text-left z-10 md:mr-50">
          <p
            className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
          >
            Bahari Studio
          </p>
          <h2
            className={`${playfair.className} text-4xl sm:text-6xl md:text-7xl font-semibold leading-tight text-gray-900`}
          >
            The Creative
            <br />
            Process
          </h2>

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
