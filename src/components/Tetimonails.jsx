import React from 'react';
import { Star, StarBorder } from '@mui/icons-material';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const data = [
    {
      id: 'sarah-johnson',
      img: '/images/mohamad-khosravi-ikjvPfC3pbI-unsplash.jpg',
      name: 'Sarah Johnson',
      rating: 5,
      review:
        'Working with Abdul was a great experience. Communication was clear, and the final product was clean, fast, and exactly what I needed. Highly recommended for modern web development projects.',
    },
    {
      id: 'emily-davis',
      img: '/images/peter-van-eijk-eiDw0oX8YQQ-unsplash.jpg',
      name: 'Emily Davis',
      rating: 4,
      review:
        'He understood my requirements quickly and delivered a responsive and well-structured website. The performance and UI were solid. Would definitely work again.',
    },
    {
      id: 'olivia-smith',
      img: '/images/redd-francisco-v6771a4avV4-unsplash.jpg',
      name: 'Olivia Smith',
      rating: 5,
      review:
        'Very professional approach and strong technical skills. The project was handled efficiently and the result exceeded expectations. Clean code and great attention to detail.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="testimonials" className="w-full bg-black py-16">
      <div className="w-[90%] max-w-6xl mx-auto">
        <h2 className="text-white text-4xl font-bold text-center mb-12">
          Testimonials
        </h2>

        <motion.div
          className="flex flex-wrap justify-center gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {data.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-black border border-[#7cc1b7] rounded-xl w-full sm:w-[80%] md:w-[45%] lg:w-[320px] p-6 flex flex-col items-center text-center text-white transition-all duration-300 hover:shadow-[0_0_10px_#7cc1b7]"
            >
              <div className="w-24 h-24 rounded-full border-4 border-[#7cc1b7] mb-4 overflow-hidden">
                <img
                  src={item.img}
                  alt={`Client ${item.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-lg font-semibold mb-2 text-[#7cc1b7]">
                {item.name}
              </h3>

              <div className="flex mb-3 text-yellow-400" aria-label={`${item.rating} star rating`}>
                {Array.from({ length: 5 }).map((_, i) =>
                  i < item.rating ? (
                    <Star key={i} fontSize="small" />
                  ) : (
                    <StarBorder key={i} fontSize="small" />
                  )
                )}
              </div>

              <p className="text-sm leading-relaxed text-gray-300">
                {item.review}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;