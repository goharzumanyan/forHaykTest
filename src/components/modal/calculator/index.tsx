"use client";
import Image from "next/image";
import React, {Dispatch, SetStateAction, useEffect, useRef} from "react";
import {languages} from "@/enums";
import './style.css'
import {useTranslations} from "next-intl";

export default function Calculator({isOpen, openModal, exchangeRate, amount, currency}: { isOpen: boolean, openModal: Dispatch<SetStateAction<boolean>>, exchangeRate: [{currency: string, rate: number}], amount: number, currency: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const t = useTranslations();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                openModal(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", () => openModal(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return isOpen ? <div ref={ref} className="calculator-container">
            <div className='toggle-modal-container' onClick={() => openModal(!isOpen)}/>

            <div className='top-container flex justify-between'>
                <h2>{t('amountExchange')}</h2>
            </div>

            <div className="list">
                {languages
                    .filter(lang => currency !== 'AMD' ? lang.currency === 'AMD' :lang.currency !== currency)
                    .map((lang) => (
                        <div key={lang.id} className="flex">
                            <Image
                                aria-hidden
                                src={`/icons/flags/${lang.id === 'fr' ? 'eu' : lang.id}.svg`}
                                alt={lang.label}
                                width={24}
                                height={16}
                                priority
                            />
                            <div className='rates'>
                                <div>{lang.currency}</div>
                                <div>1 {lang.currency === 'AMD' ? currency : lang.currency} ≈ {' '}
                                    {exchangeRate.find((rate: {currency: string, rate: number}) => rate?.currency === (lang.currency === 'AMD' ? currency : lang.currency))?.rate}
                                    {' '}AMD
                                </div>
                            </div>
                            <div className='equivalent'>
                            {`≈ ${lang.currency === 'AMD' ?
                                (Number(exchangeRate.find((rate: {currency: string, rate: number}) => rate?.currency === currency)?.rate) * amount).toLocaleString('en-US') :
                                (Math.round((amount / (exchangeRate.find((rate: {currency: string, rate: number}) => rate?.currency === lang.currency)?.rate || 0))* 100) /100).toLocaleString('en-US')} ${lang.icon}`}
                        </div>
                        </div>
                    ))}
                <div className='triangle'/>
            </div>
        </div>
        : null
}
