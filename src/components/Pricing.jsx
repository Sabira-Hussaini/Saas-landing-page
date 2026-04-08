import {motion} from "framer-motion"

const Pricing = () => {
    const imageVariant = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };
  return (
    <div className="py-20 w-4/5 m-auto flex flex-col md:flex-row justify-between items-center space-y-10 md:space-y-0">
      
      <div className="md:w-1/2 space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold">
          Maximize Your Efficiency with EPIC Inc.
        </h1>
        <h3 className="text-3xl md:text-5xl font-bold">$29,99.99</h3>
        <p className="md:text-2xl leading-relaxed">
          {" "}
          Tailored virtual services for your business, supporting your team remotely so they can thrive.
        </p>
      </div>

      <div className="md:w-1/3 w-full">
        <motion.img
            src="/dow.png"
            alt="stats"
            className="w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5 }}
            variants={imageVariant}
          />
      </div>

    </div>
  );
};

export default Pricing;