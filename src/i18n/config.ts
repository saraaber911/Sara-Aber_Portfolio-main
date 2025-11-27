import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        about: 'About',
        experience: 'Experience',
        projects: 'Projects',
        skills: 'Skills',
        education: 'Education',
        certifications: 'Certifications',
        contact: 'Contact'
      },
      hero: {
        greeting: 'Hello, I\'m',
        title: 'Front-End Developer — ReactJS',
        location: 'Cairo, Egypt',
        cta: 'Get In Touch',
        download: 'Download CV'
      },
      about: {
        title: 'About Me',
        description: 'Dynamic and results-oriented Front-End Developer with 2+ years of experience, specializing in HTML, CSS, JavaScript, React.js, Bootstrap and Git. Adept at responsive design, UI/UX best practices, performance optimization, and web accessibility. Known for a strong problem solving mindset, adaptability, and the ability to collaborate effectively within cross-functional teams. Proven track record of enhancing website performance by developing scalable, visually appealing, and accessible web applications that provide seamless user experiences.'
      },
      experience: {
        title: 'Experience',
        freelancer: 'Freelancer',
        trainee: 'Front-End Development Trainee',
        engineer: 'Software Engineer',
        present: 'Present'
      },
      projects: {
        title: 'Projects',
        viewCode: 'View Code',
        viewLive: 'View Live'
      },
      skills: {
        title: 'Skills',
        languages: 'Languages & Frameworks',
        tools: 'Development Tools',
        stateManagement: 'State Management',
        performance: 'Performance & Optimization',
        design: 'Design & UI/UX',
        soft: 'Soft Skills'
      },
      education: {
        title: 'Education',
        degree: 'BS in Computers and Systems',
        university: 'Faculty of Engineering/Zagazig University',
        gpa: 'GPA',
        graduation_Project:'Graduation Project',
        coursework: 'Coursework'
      },
      certifications: {
        title: 'Certifications'
      },
      contact: {
        title: 'Get In Touch',
        subtitle: 'Feel free to reach out for collaborations or just a friendly hello',
        email: 'Email',
        phone: 'Phone',
        linkedin: 'LinkedIn',
        github: 'GitHub'
      },
      footer: {
        rights: 'All rights reserved',
        builtWith: 'Built with React & Tailwind CSS'
      }
    }
  },
  ar: {
    translation: {
      nav: {
        about: 'نبذة',
        experience: 'الخبرة',
        projects: 'المشاريع',
        skills: 'المهارات',
        education: 'التعليم',
        certifications: 'الشهادات',
        contact: 'التواصل'
      },
      hero: {
        greeting: 'مرحباً، أنا',
        title: 'مطورة واجهات أمامية — ReactJS',
        location: 'القاهرة، مصر',
        cta: 'تواصل معي',
        download: 'تحميل السيرة الذاتية'
      },
      about: {
        title: 'نبذة عني',
        description: 'مطورة واجهات أمامية ديناميكية وموجهة نحو النتائج مع أكثر من عامين من الخبرة، متخصصة في HTML و CSS و JavaScript و React.js و Bootstrap و Git. ماهرة في التصميم المتجاوب وأفضل ممارسات واجهة المستخدم وتجربة المستخدم وتحسين الأداء وإمكانية الوصول إلى الويب. معروفة بعقلية قوية في حل المشكلات والقدرة على التكيف والقدرة على التعاون بفعالية ضمن فرق متعددة التخصصات. سجل حافل في تحسين أداء موقع الويب من خلال تطوير تطبيقات ويب قابلة للتطوير وجذابة بصرياً وسهلة الوصول توفر تجارب مستخدم سلسة.'
      },
      experience: {
        title: 'الخبرة العملية',
        freelancer: 'مستقلة',
        trainee: 'متدربة تطوير واجهات أمامية',
        engineer: 'مهندسة برمجيات',
        present: 'حالياً'
      },
      projects: {
        title: 'المشاريع',
        viewCode: 'عرض الكود',
        viewLive: 'عرض مباشر'
      },
      skills: {
        title: 'المهارات',
        languages: 'اللغات والأطر',
        tools: 'أدوات التطوير',
        stateManagement: 'إدارة الحالة',
        performance: 'الأداء والتحسين',
        design: 'التصميم وواجهة المستخدم',
        soft: 'المهارات الشخصية'
      },
      education: {
        title: 'التعليم',
        degree: 'بكالوريوس الحاسبات والمنظومات',
        university: 'كلية الهندسة/جامعة الزقازيق',
        gpa: 'المعدل التراكمي',
        graduation_Project:'مشروع التخرج',
        coursework: 'المقررات الدراسية'
      },
      certifications: {
        title: 'الشهادات'
      },
      contact: {
        title: 'تواصل معي',
        subtitle: 'لا تتردد في التواصل للتعاون أو لمجرد إلقاء التحية',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        linkedin: 'لينكد إن',
        github: 'جيت هاب'
      },
      footer: {
        rights: 'جميع الحقوق محفوظة',
        builtWith: 'مبني باستخدام React و Tailwind CSS'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
