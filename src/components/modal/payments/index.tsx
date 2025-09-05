"use client";
import Image from "next/image";
import React, {useEffect, useRef} from "react";
import {paymentOptions} from "@/enums";
import './style.css'

export default function Payments({
                                     isOpen,
                                     openModal,
                                     selectedOption,
                                     handleSelectPayment,
                                     paymentSystems,
                                     form}:
{
    isOpen: boolean,
    openModal: (state: boolean) => void,
    selectedOption: string,
    handleSelectPayment: (option: string) => void,
    paymentSystems: string[],
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: any
}) {

    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                openModal(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);

        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

    return isOpen ? <div ref={ref} className="payment-container">

            <div className='toggle-modal-container' onClick={() => openModal(!isOpen)}/>
            {paymentSystems?.map(system =>
                paymentOptions
                    .filter(option => option.value === system)
                    .map(option => (
                        <div
                            key={option.id}
                            onClick={() => {
                                handleSelectPayment(option.value)
                                form.setFieldValue("paymentSystem", option.value)
                                openModal(false);
                            }}
                            className='flex'
                        >
                            <Image
                                src={`/icons/paymentSystems/${option.id}.svg`}
                                alt={option.label}
                                width={32}
                                height={32}
                                priority
                            />
                            {option.label}
                            {selectedOption !== option.value ?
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
                    ))
            )}
            </div>
        : null
}
