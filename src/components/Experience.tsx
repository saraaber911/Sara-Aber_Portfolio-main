import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { experiences } from '../data/portfolioData';

const Experience = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16"
        >
          {t('experience.title')}
        </motion.h2>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-200 dark:bg-blue-900 hidden md:block"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:w-1/2 ${
                index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'
              }`}
            >
              <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-4 hidden md:block">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-800"></div>
              </div>

              <motion.div
                whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
                className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg"
              >
                <div className="flex items-center mb-2 md:justify-end">
                  <Briefcase className="w-5 h-5 text-blue-500 rtl:ml-2 ltr:mr-2" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {exp.title}
                  </h3>
                </div>
                <p className="text-lg text-blue-600 dark:text-blue-400 mb-2">{exp.company}</p>
                <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4 md:justify-end">
                  <Calendar className="w-4 h-4 rtl:ml-1 ltr:mr-1" />
                  <span className="text-sm">
                    {exp.period.start} - {exp.period.end === 'Present' ? t('experience.present') : exp.period.end}
                  </span>
                </div>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-blue-500 rtl:ml-2 ltr:mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
