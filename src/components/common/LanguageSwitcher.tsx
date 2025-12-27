import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { cn } from '../../lib/utils';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'vi' ? 'en' : 'vi';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={cn(
        'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
        'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
      )}
      aria-label={t('sidebar.languageSwitcher.label')}
    >
      <Languages className="h-5 w-5 shrink-0" />
      <span className="flex-1 text-left">
        {i18n.language === 'vi' 
          ? t('sidebar.languageSwitcher.vietnamese')
          : t('sidebar.languageSwitcher.english')
        }
      </span>
      <span className="text-xs text-sidebar-foreground/50 uppercase">
        {i18n.language}
      </span>
    </button>
  );
}
