"use client";
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import {languages} from "@/enums";
import './style.css'

export default function Language() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const ref = useRef<HTMLDivElement>(null);

    const currentLocale = pathname.split("/")[1] || 'hy';

    const handleSelectLanguage = (lng: string) => {
        const pathSegments = pathname.split("/");
        pathSegments[1] = lng;
        const newPath = pathSegments.join("/");

        router.replace(`${newPath}?${searchParams.toString()}`);
        setIsDropdownOpen(false);
    };


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="language-container">

            <div className="selectedLanguage" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                <Image
                    src={`/icons/flags/${currentLocale}.svg`}
                    alt={currentLocale}
                    width={24}
                    height={16}
                    priority
                />
                <span className="anchor">{' '}</span>
            </div>
            {isDropdownOpen && (<div className='modal-overlay'/>)}

            {isDropdownOpen && (
                <div ref={ref} className="dropdown">
                    <div className='toggle-modal-container' onClick={() => setIsDropdownOpen(!isDropdownOpen)}/>
                    {languages
                        .map((lang) => (
                            <div key={lang.id} onClick={() => handleSelectLanguage(lang.id)} className="flex">
                                <Image
                                    aria-hidden
                                    src={`/icons/flags/${lang.id}.svg`}
                                    alt={lang.label}
                                    width={24}
                                    height={16}
                                    priority
                                />
                                {lang.name}

                                {lang.id !== currentLocale ?
                                    <Image
                                        className='check'
                                        src={`/icons/circle.svg`}
                                        alt="Not selected"
                                        width={24}
                                        height={24}
                                        priority
                                    /> :
                                    <Image
                                        className='check not-checked'
                                        src={`/icons/check-circle.svg`}
                                        alt="Selected"
                                        width={24}
                                        height={24}
                                        priority
                                    />}
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
}
