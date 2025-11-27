import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Mail, Github, Linkedin, Download } from 'lucide-react';
import { Button } from '@mui/material';
import { personalInfo } from '../data/portfolioData';
import profileImage from '../profile.png/7faf8af6-dde8-416d-aa01-6a22a466641c.jfif';

const Hero = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 pt-16">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
      >
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <img
            src={profileImage}
            alt={personalInfo.name}
            className="w-44 h-44 mx-auto mb-6 rounded-full object-cover shadow-2xl border-4 border-white dark:border-gray-800"
          />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 dark:text-gray-400 mb-2"
        >
          {t('hero.greeting')}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4"
        >
          {personalInfo.name}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl text-blue-600 dark:text-blue-400 mb-6"
        >
          {t('hero.title')}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center space-x-2 rtl:space-x-reverse text-gray-600 dark:text-gray-400 mb-8"
        >
          <MapPin className="w-5 h-5" />
          <span>{t('hero.location')}</span>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            sx={{
              background: 'linear-gradient(45deg, #2563eb 30%, #06b6d4 90%)',
              boxShadow: '0 3px 5px 2px rgba(37, 99, 235, .3)',
              '&:hover': {
                background: 'linear-gradient(45deg, #1d4ed8 30%, #0891b2 90%)',
              }
            }}
          >
            {t('hero.cta')}
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<Download />}
            onClick={() => window.open('https://drive.google.com/uc?export=download&id=1YIDyivw372jd3nMQqWCjXEl_6AtzE4Ca', '_blank')}
          >
            {t('hero.download')}
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center space-x-4 rtl:space-x-reverse"
        >
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <Mail className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <Github className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <Linkedin className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </motion.a>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-16"
        >
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
