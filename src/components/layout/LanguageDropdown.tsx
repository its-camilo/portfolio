import { Select } from 'glisse';
import { useLanguage, type Language } from '@/contexts/LanguageContext';

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: '🇺🇸 English' },
  { code: 'es', label: '🇪🇸 Español' },
];

/**
 * Language selector (Liquid Glass select). Options are the native ones, so
 * screen readers and mobile pickers work without extra code.
 */
export function LanguageDropdown() {
  const { language, setLanguage } = useLanguage();

  return (
    <Select
      aria-label="Language"
      size="md"
      items={languages.map((lang) => ({ value: lang.code, label: lang.label }))}
      value={language}
      onValueChange={(value) => setLanguage(value as Language)}
    />
  );
}
