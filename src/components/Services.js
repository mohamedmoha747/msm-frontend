import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Treatment = () => {
  const treatments = [
    { name: 'Teeth Whitening', image: process.env.PUBLIC_URL + '/images/Teeth-Whitening.jpeg', description: 'From stained to brighter, whiter smile' },
    { name: 'Dental Implants', image: process.env.PUBLIC_URL + '/images/Dental-implants.jpeg', description: 'From missing teeth to restored full functionality' },
    { name: 'Orthodontic Treatment', image: process.env.PUBLIC_URL + '/images/Orthodontic.jpeg', description: 'From misaligned teeth to perfectly aligned smile' },
    { name: 'Cosmetic Dentistry', image: process.env.PUBLIC_URL + '/images/Costemic-dentistry.jpeg', description: 'From uneven smile to enhanced aesthetics' },
    { name: 'Root Canal Treatment', image: process.env.PUBLIC_URL + '/images/ROOT-CANEL.jpeg', description: 'From pain and infection to healthy tooth restoration' },
    { name: 'Dental Crowns', image: process.env.PUBLIC_URL + '/images/Dental-Crown.jpeg', description: 'From damaged tooth to strong and natural appearance' },
    { name: 'Wisdom Tooth Extraction', image: process.env.PUBLIC_URL + '/images/wisdom-tooth-extraction.png', description: 'Safe removal of impacted wisdom teeth for pain relief' },
    { name: 'Jaw Surgery', image: process.env.PUBLIC_URL + '/images/jaw-surgery.png', description: 'Corrective surgery for jaw alignment and facial structure' },
    { name: 'Bone Grafting', image: process.env.PUBLIC_URL + '/images/bone-grafting.png', description: 'Restore bone density for dental implants and health' },
    { name: 'Facial Trauma Treatment', image: process.env.PUBLIC_URL + '/images/Facial-Trauma-Treatment.png', description: 'Repair facial injuries and restore function' },
    { name: 'Gum Treatment', image: process.env.PUBLIC_URL + '/images/Gum-Treatment.png', description: 'Comprehensive care for healthy gums and teeth' },
    { name: 'Cyst Tumor Removal', image: process.env.PUBLIC_URL + '/images/Cyst-Tumor-Removal.png', description: 'Safe removal of oral cysts and tumors' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const cardHoverVariants = {
    hover: {
      y: -12,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const slugify = (name) => name.toLowerCase().replace(/\s+/g, '-');

  return (
    <section className="py-16 md:py-20 lg:py-24 px-4 bg-accent-50 dark:bg-slate-800">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
            Our Treatments
          </h2>
          <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 md:mt-6 text-base md:text-lg max-w-2xl mx-auto">
            We provide a wide range of dental treatments designed for comfort and long-lasting results.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {treatments.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              initial="hidden"
              animate="visible"
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center overflow-hidden"
            >
              <motion.div variants={cardHoverVariants}>
                <div className="w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 mx-auto mb-4 rounded-xl overflow-hidden shadow-md">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <h3 className="text-base md:text-lg font-semibold bg-gradient-to-r from-primary-500 to-primary-600 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-6">
                  {service.description}
                </p>
                <Link
                  to={`/treatment/${slugify(service.name)}`}
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-primary-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-primary-600 shadow-md hover:shadow-lg"
                >
                  Read More
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Treatment;