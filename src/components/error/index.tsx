import React from "react";
import './style.css';
import Image from "next/image";
import { useTranslations } from "next-intl";
import hyMessage from '../../locales/hy/hy.json';
import ruMessage from '../../locales/ru/ru.json';
import enMessage from '../../locales/en/en.json';
import frMessage from '../../locales/fr/fr.json';

const Error = ({ text, image, language = '' }: { text: string; image: string; language: string }) => {
    const t = useTranslations();

    const getMessageByLanguage = () => {
        if (!language) return t(text);
        switch (language) {
            case 'hy':
                /* @ts-expect-error: language can be empty */
                return hyMessage[text] || text;
            case 'ru':
                /* @ts-expect-error: language can be empty */
                return ruMessage[text] || text;
            case 'fr':
                /* @ts-expect-error: language can be empty */
                return frMessage[text] || text;
            case 'en':
            default:
                /* @ts-expect-error: language can be empty */
                return enMessage[text] || text;
        }
    };

    return (
        <div className="error-container">
            <Image
                aria-hidden
                src={`/images/${image}.svg`}
                alt="Error"
                width={146}
                height={106}
                priority
            />
            <div className="disclaimer">{getMessageByLanguage()}</div>
        </div>
    );
};

export default Error;
