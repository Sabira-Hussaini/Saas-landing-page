import { motion } from "framer-motion";

const Footer = () => {
  const footerVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeInOut" },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.5 }}
      variants={footerVariant}
      className="py-20"
    >
      <div className="w-4/5 m-auto grid md:grid-cols-4 gap-6 px-4">
        
        <div>
          <h2 className="text-xl font-bold mb-2">About Us</h2>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div>
          <h2 className="font-bold mb-2">Customer Service</h2>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white">FAQs</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white">Refunds</a></li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold mb-2">Follow Us</h2>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white">Facebook</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white">YouTube</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white">Instagram</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Newsletter</h3>
          <p>Enter your email to get the latest news and updates.</p>

          <form
            className="mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Subscribed!");
            }}
          >
            <label className="sr-only">Email</label>
            <input
              type="email"
              placeholder="Your email address"
              className="p-2 w-full rounded-md border text-gray-600"
              required
            />
            <button
              type="submit"
              className="mt-2 w-full p-2 bg-stone-800 rounded-md font-semibold text-white"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      <div className="text-center mt-10 text-gray-400">
        <p>&copy; {new Date().getFullYear()} Lunar. All rights reserved</p>
      </div>
    </motion.footer>
  );
};

export default Footer;