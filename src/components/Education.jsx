import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  {
    date: '2020 - 2022',
    title: 'Secondary Education',
    description:
      'Completed secondary education with a strong focus on science and mathematics. Built analytical thinking and developed early interest in technology and problem-solving.',
  },
  {
    date: '2022 - 2024',
    title: 'Intermediate (Pre-Medical)',
    description:
      'Studied biology and core science subjects, developing discipline and analytical thinking. Later transitioned interest toward technology and software development.',
  },
  {
    date: '2025 - 2029',
    title: 'Bachelor in Computer Science (In Progress)',
    description:
      'Currently pursuing a degree in Computer Science with a focus on software engineering, data structures, and full-stack web development. Actively building real-world projects using modern technologies.',
  },
  {
    date: '2024 - Present',
    title: 'MERN Stack Developer ',
    description:
      'Building full-stack applications using MongoDB, Express, React, and Node.js. Working on authentication systems, REST APIs, and e-commerce workflows. Focused on practical learning and developing production-level projects.',
  },
];
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const wordVariants = {
  hidden: { x: -30, opacity: 0 },
  visible: { x: 0, opacity: 1 },
};

const Education = () => {
  const phrases = ['My Education'];
  const [index, setIndex] = useState(0);
  const [words, setWords] = useState(phrases[0].split(''));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setWords(phrases[index].split(''));
  }, [index]);

  return (
    <div id="education" className="w-full bg-[#0b0d0d] py-12">
      <div className="w-[90%] mx-auto">
        <h2 className="text-center font-title text-3xl md:text-4xl text-white font-bold mb-4">
          <motion.span
            className="text-[#7cc1b7] flex justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={index}
          >
            {words.map((char, i) => (
              <motion.span key={i} variants={wordVariants}>
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.span>
        </h2>

        <div className="relative mt-16">
          {/* Vertical Line */}
          <div className="absolute w-1 bg-[#7cc1b7] h-full left-1/2 transform -translate-x-1/2 z-0" />

          {timelineData.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div key={index} className="relative w-full mb-12 md:mb-20">
                {/* Desktop layout */}
                <div className="hidden md:flex items-center w-full">
                  <div className={`w-1/2 ${isLeft ? 'pr-4' : 'pl-4'}`}>
                    {isLeft ? (
                      <motion.div
                        className="bg-black text-white border border-[#7cc1b7] p-6 rounded-lg shadow-lg w-full max-w-md ml-auto mr-8"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px 5px #7cc1b7' }}
                      >
                        <div className="text-[#7cc1b7] font-semibold text-sm mb-2">{item.date}</div>
                        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                        <p className="text-sm leading-relaxed">{item.description}</p>
                      </motion.div>
                    ) : (
                      <div className="w-full max-w-md"></div>
                    )}
                  </div>

                  <div className="w-6 h-6 bg-[#7cc1b7] rounded-full z-10 mx-auto">
                    <div className="w-full h-full bg-[#7cc1b7] rounded-full animate-pulse"></div>
                  </div>

                  <div className={`w-1/2 ${!isLeft ? 'pl-4' : 'pr-4'}`}>
                    {!isLeft ? (
                      <motion.div
                        className="bg-black text-white border border-[#7cc1b7] p-6 rounded-lg shadow-lg w-full max-w-md mr-auto ml-8"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px 5px #7cc1b7' }}
                      >
                        <div className="text-[#7cc1b7] font-semibold text-sm mb-2">{item.date}</div>
                        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                        <p className="text-sm leading-relaxed">{item.description}</p>
                      </motion.div>
                    ) : (
                      <div className="w-full max-w-md"></div>
                    )}
                  </div>
                </div>

                {/* Mobile layout */}
                <div className="md:hidden flex flex-col items-center w-full relative">
                  {/* Dot */}
                  <div className="w-4 h-4 bg-[#7cc1b7] rounded-full z-10 mb-4 relative">
                    <div className="w-full h-full bg-[#7cc1b7] rounded-full animate-pulse"></div>
                  </div>

                  {/* Card */}
                  <motion.div
                    className="bg-black text-white border border-[#7cc1b7] p-4 rounded-lg shadow-lg w-[85%] relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="text-[#7cc1b7] font-semibold text-xs mb-1">{item.date}</div>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <p className="text-xs leading-relaxed">{item.description}</p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Education;
