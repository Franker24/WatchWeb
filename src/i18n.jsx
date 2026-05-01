import React, { useMemo, useState } from 'react';
import { getLocalizedValue, LanguageContext, translations } from './i18n-context';

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'es');

    const toggleLanguage = () => {
        setLanguage((current) => {
            const next = current === 'es' ? 'en' : 'es';
            localStorage.setItem('language', next);
            return next;
        });
    };

    const value = useMemo(() => {
        const t = (path) => path.split('.').reduce((acc, key) => acc?.[key], translations[language]) ?? path;

        return {
            language,
            locale: language === 'es' ? 'es-ES' : 'en-US',
            t,
            toggleLanguage,
            getText: (input) => getLocalizedValue(input, language),
        };
    }, [language]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
