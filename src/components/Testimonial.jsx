import { motion } from "framer-motion";

const Testimonials = () => {

  const testimonialsData = [
    {
      image: "https://randomuser.me/api/portraits/men/24.jpg",
      name: "Michael Renner",
      position: "Founder",
      feedback:
        "Their assistance has streamlined our operations, offering technical expertise whenever we needed it.",
    },
    {
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      name: "Samira Johnson",
      position: "Creative Lead",
      feedback:
        "We've leveraged their services to manage our remote workforce, and it has been transformative.",
    },
    {
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      name: "Alex Woods",
      position: "Operations Manager",
      feedback:
        "The virtual support system has allowed us to scale efficiently and handle complex tasks seamlessly.",
    },
  ];

  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="py-10 bg-white/5e">
      <div className="w-4/5 m-auto space-y-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-5"
        >
          <h1 className="text-center text-lg md:text-2xl font-bold">
            Client Reviews
          </h1>
          <h2 className="text-sm md:text-xl font-semibold text-center">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br />
            Eveniet molestias commodi, obcaecati maxime quam laudantium eos eum nostrum.
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 py-10">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={index}
              className="p-5 space-y-5 border border-black rounded-lg flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full border-2"
                />
                <div className="text-left">
                  <h1 className="font-bold text-lg">{testimonial.name}</h1>
                  <p className="text-sm text-gray-400">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-center">{testimonial.feedback}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;