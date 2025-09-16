import { useTranslation } from 'react-i18next';
import { ChevronDown, Globe01 } from '@untitledui/icons';
import { Button } from '@/components/base/buttons/button';
import { Dropdown } from '@/components/base/dropdown/dropdown';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
  };

  return (
    <Dropdown.Root>
      <Button 
        color="secondary" 
        size="sm" 
        className="gap-2"
        iconLeading={Globe01}
        iconTrailing={ChevronDown}
      >
        <span className="hidden sm:inline">{currentLanguage.flag} {currentLanguage.name}</span>
        <span className="sm:hidden">{currentLanguage.flag}</span>
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu className="min-w-[150px]">
          {languages.map((language) => (
            <Dropdown.Item
              key={language.code}
              onAction={() => handleLanguageChange(language.code)}
              className={i18n.language === language.code ? 'bg-secondary' : ''}
            >
              <span className="mr-2">{language.flag}</span>
              {language.name}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  );
}