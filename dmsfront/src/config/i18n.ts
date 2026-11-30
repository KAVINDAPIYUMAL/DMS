import type { Dictionary, Language } from '@/types';

/**
 * Trilingual dictionaries (English, Sinhala, Tamil) for the portal login and branding.
 */
export const dictionaries: Record<Language, Dictionary> = {
  en: {
    title: 'Document Tracking and Workflow System',
    subTitle: 'Department of Government Information',
    deptNameEn: 'Department of Government Information',
    deptNameSi: 'රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තුව',
    deptNameTa: 'அரச தகவல் திணைக்களம்',
    usernamePlaceholder: 'Username / Official Email',
    passwordPlaceholder: 'Password',
    loginButton: 'Login',
    welcomeMessage: 'Welcome to DGI Document Workflow Portal',
  },
  si: {
    title: 'ලේඛන ලුහුබැඳීමේ සහ කාර්ය ප්‍රවාහ පද්ධතිය',
    subTitle: 'රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තුව',
    deptNameEn: 'Department of Government Information',
    deptNameSi: 'රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තුව',
    deptNameTa: 'அரச தகவல் திணைக்களம்',
    usernamePlaceholder: 'පරිශීලක නාමය / නිල ඊමේල්',
    passwordPlaceholder: 'මුරපදය',
    loginButton: 'ඇතුළු වන්න',
    welcomeMessage: 'රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තු ලේඛන පද්ධතියට සාදරයෙන් පිළිගනිමු',
  },
  ta: {
    title: 'ஆவண கண்காணிப்பு மற்றும் பணிப்பாய்வு முறைமை',
    subTitle: 'அரச தகவல் திணைக்களம்',
    deptNameEn: 'Department of Government Information',
    deptNameSi: 'රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තුව',
    deptNameTa: 'அரச தகவல் திணைக்களம்',
    usernamePlaceholder: 'பயனர்பெயர் / உத்தியோகபூர்வ மின்னஞ்சல்',
    passwordPlaceholder: 'கடவுச்சொல்',
    loginButton: 'உள்நுழைக',
    welcomeMessage: 'அரச தகவல் திணைக்கள ஆவண போர்ட்டலுக்கு வரவேற்கிறோம்',
  },
};
