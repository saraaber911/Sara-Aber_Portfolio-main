import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <p className="text-center text-gray-400 flex items-center">
            {t('footer.builtWith')} <Heart className="w-4 h-4 mx-1 text-red-500" />
          </p>
          <p className="text-center text-gray-400">
            © {currentYear} {personalInfo.name}. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
