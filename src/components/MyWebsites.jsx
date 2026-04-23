import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@mui/material';

const MyWebsites = () => {
  const data = [
    { name: 'E-commerce', image: '/images/website-01.avif', live : 'woman-store.vercel.app'},
    { name: 'E-commerce', image: '/images/website-02.avif', live : 'movie-app-beryl-kappa.vercel.app' },
    { name: 'E-commerce', image: '/images/website-03.avif', live : 'ecommerece-shoe.vercel.app' },
    { name: 'E-commerce', image: '/images/website-04.avif', live : '' },
    { name: 'E-commerce', image: '/images/website-05.avif', live : '' },
    { name: 'E-commerce', image: '/images/website-06.avif', live : '' },
    { name: 'E-commerce', image: '/images/website-07.avif', live : '' },
    { name: 'E-commerce', image: '/images/website-08.avif', live : '' },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.5,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <div id='website' className="w-full h-full bg-black py-12">
      <div className="w-[90%] mx-auto">
        <h2 className="text-white text-4xl font-title font-bold text-center mb-10">My Websites Demo</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6  ">
          {data.map((site, index) => (
           <Link 
            href={`https://${site.live}`} 
            target="_blank" 
            underline="none" 
            sx={{ color: 'inherit', textDecoration: 'none' }}
          >
            <motion.div
              key={index}
              className="bg-black border border-[rgba(124,193,183,0.3)] rounded-lg overflow-hidden p-4 flex flex-col items-center transition-all transform hover:shadow-[0px_0px_5px_5px_#7cc1b7]"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.02 }}
              custom={index}
            >
              <img
                src={site.image}
                alt={site.name}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="text-[#7cc1b7] text-lg font-semibold">{site.name}</h3>
            </motion.div>
          </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyWebsites;
