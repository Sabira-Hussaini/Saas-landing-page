import { Play } from "lucide-react";
import {motion} from "framer-motion"

const Hero = () => {
  const textVariant = {
    hidden:{opacity: 0, x:-100,},
    visible: {opacity: 1, x:0},
    transition: {duration: 0.2, ease: "easeInOut"}

  }
   const buttonVariant = {
    hidden:{opacity: 0,},
    visible: {opacity: 1, },
    transition: {duration: 0.8,
      delay: 0.2
    }

  }
   const imageVariant = {
    hidden:{opacity: 0, x:50,},
    visible: {opacity: 1, x:0},
    transition: {duration: 0.4}

  }
  return (
    <div className="w-4/5 m-auto flex flex-col md:flex-row justify-between items-center space-y-10 md:space-y-0">
      
      {/* LEFT SIDE */}
      <div className="md:w-1/2 py-20 space-y-6">
        <motion.p initial="hidden" 
        whileInView="visible" viewport={{amount: 0.5}}
         variants={{textVariant}}>__Innovation Requires Courage</motion.p>

        <motion.h1 initial="hidden"
        whileInView="visible" viewport={{amount: 0.5}} variants={{textVariant}} className="text-5xl md:text-7xl font-bold">
          Being Innovators Requires Courage
        </motion.h1>

        <p className="md:text-lg">
          Understanding your capacity for risk can guide your business into
          untapped opportunities, helping you navigate growth.
        </p>

        <div className="space-x-5 flex items-center">
          <motion.button initial= "hidden" whileInView ="visible" variants={buttonVariant}
          viewport={{amount:0.5}} className="rounded-full px-5 py-3 bg-black font-semibold text-white">
            Book
          </motion.button>

          <motion.button initial= "hidden" whileInView ="visible" variants={buttonVariant}
          viewport={{amount:0.5}}className="flex items-center space-x-3">
            <span className="w-8 h-8 flex justify-center items-center bg-black text-white rounded-full">
              <Play className="w-4 h-4 text-white" />
            </span>
            <span>Watch Video</span>
          </motion.button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="md:w-1/3 w-full">
       <motion.img 
  initial="hidden" 
  whileInView="visible" 
  viewport={{ amount: 0.5 }} 
  variants={imageVariant} 
  src="/download.png"  
  alt="hero" 
  className="w-full"
/>
      </div>

    </div>
  );
};

export default Hero;