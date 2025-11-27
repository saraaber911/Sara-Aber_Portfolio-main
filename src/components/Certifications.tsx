import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { Award, Calendar } from 'lucide-react';
import { certifications } from '../data/portfolioData';

const Certifications = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16"
        >
          {t('certifications.title')}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
              className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6"
            >
              <div className="flex items-start mb-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg rtl:ml-3 ltr:mr-3 flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 mb-2">{cert.issuer}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
                <Calendar className="w-4 h-4 rtl:ml-1 ltr:mr-1" />
                <span className="text-sm">{cert.date}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-sm">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
