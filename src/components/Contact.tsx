import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactMethods = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: personalInfo.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`,
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: Phone,
      label: t('contact.phone'),
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Linkedin,
      label: t('contact.linkedin'),
      value: 'Sara Aber',
      href: personalInfo.linkedin,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Github,
      label: t('contact.github'),
      value: 'SaraAber',
      href: personalInfo.github,
      color: 'from-gray-700 to-gray-900'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-lg p-6 flex items-center hover:shadow-xl transition-shadow"
            >
              <div className={`p-4 bg-gradient-to-r ${method.color} rounded-lg rtl:ml-4 ltr:mr-4`}>
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{method.label}</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{method.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
