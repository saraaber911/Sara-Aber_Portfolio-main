import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { education } from '../data/portfolioData';

const Education = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16"
        >
          {t('education.title')}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-lg p-8"
          >
            <div className="flex items-center mb-4">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg rtl:ml-4 ltr:mr-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {t('education.degree')}
                </h3>
                <p className="text-lg text-blue-600 dark:text-blue-400">
                  {t('education.university')}
                </p>
              </div>
            </div>

            <div className="flex items-center text-gray-700 dark:text-gray-300 mb-4">
              <Calendar className="w-5 h-5 rtl:ml-2 ltr:mr-2" />
              <span>{education.period.start} - {education.period.end}</span>
            </div>

            <div className="flex items-center text-gray-700 dark:text-gray-300 mb-6">
              <Award className="w-5 h-5 rtl:ml-2 ltr:mr-2" />
              <span>{t('education.gpa')}: {education.gpa}</span>
            </div>

            <div className="flex items-center text-gray-700 dark:text-gray-300 mb-6">
              <Award className="w-5 h-5 rtl:ml-2 ltr:mr-2" />
              <span>{t('education.graduation_Project')}: {education.graduation_Project}</span>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                {t('education.coursework')}:
              </h4>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-lg shadow"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
