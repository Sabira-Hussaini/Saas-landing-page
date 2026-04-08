
import { SiGoogleassistant, SiDatabricks } from "react-icons/si";
import {motion} from "framer-motion"

const Insights = () => {
  const insightsData = [
    {
      title: "Productivity Enhancer",
      date: "July 2023",
      icon: <SiGoogleassistant size={30} />,
      description:
        "Dynamic visibility tools built to drive engagement.",
    },
    {
      title: "Remote Assistance",
      date: "Oct 2023",
      icon: <SiDatabricks size={30} />,
      description:
        "Professional support for teams operating from ",
    },
  ];

  const cardVariant = {
    hidden:{opacity:0, scale:0.8},
  visible: (i)=> ({opacity:1, scale:1,
    transition: {duration: 0.5,
      delay: i*0.2,
      ease: "easeInOut"
    }
  }) }

  return (
    <div className="w-4/5 m-auto py-20 flex flex-col md:flex-row justify-between space-y-10 md:space-y-0">
      <div className="md:w-1/3 space-y-4">
        <motion.h2 initial={{opacity:0, y:-50}} whileInView={{opacity: 1, y:0}}
        transition={{duration:0.5}} className="text-2xl font-bold" >Industry Insights</motion.h2>
        < motion.p initial={{opacity:0, y:-50}} whileInView={{opacity: 1, y:0}}
        transition={{duration:0.5}}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod cupiditate,
          ea rerum possimus tempora deserunt neque cumque soluta voluptatibus quia.
        </motion.p>

        <div className="flex items-center space-x-2 ">
          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            className="w-12 h-12 rounded-full border-4"
            alt=""
          />

          <div>
            <h1 className="font-bold text-lg">Michel Runner</h1>
            <p className="text-sm text-gray-400">CEO, Founder</p>
          </div>
        </div>
      </div>

      <div className="md:w-1/2 flex flex-col md:flex-row md:space-x-5 space-y-5 md:space-y-0 space-x-5 ">
        {insightsData.map((insight, index) => (
          <div 
          initial= "hidden"
          whileInView= "visible"
          variants={cardVariant}
          viewPort={{amount: 0.5}}
          
          className="border-4 w-full p-4 border-white/50 rounded-xl space-y-4" key={index}>
            <div className="flex justify-between">
              <div className="space-y-2">
                <button className="p-3 rounded-full bg-violet-300 text-violet-800">{insight.icon}</button>
                <h1 className="text-xl font-bold">{insight.title}</h1>
              </div>
              <p>{insight.date}</p>
            </div>
            <p className="leading-loose text-lg">{insight.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;