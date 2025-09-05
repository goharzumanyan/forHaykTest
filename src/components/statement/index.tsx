"use client"
import React, { useEffect, useState } from 'react';
import Loader from '../loader';
import 'react-dots-loader/index.css';
import {catchError, getLocalizedAdditionalField, getStatement} from "@/helpers/methods";
import {errorValues, statementValues} from "@/enums";
import Error from "../error";
import {usePathname, useSearchParams} from "next/navigation";
import { useTranslations } from 'next-intl';
import Image from "next/image";
import './style.css'
import axios from "axios";
import {endpoints} from "@/configs";

const Statement = () => {
    const [statementData, setStatementData] = useState(statementValues);
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState(errorValues)
    const t = useTranslations();
    const searchParams = useSearchParams();
    const id =  searchParams.get("id");
    const pathname = usePathname();
    const language = pathname.split("/")[1] || 'hy';
    document.body.style.backgroundColor = "#E1E4E8";

    const downloadStatement = () => {
        axios.get(`${endpoints.getStatementPDF}${id}`, {responseType: 'blob', params: {language: language} }).then((response) => {
            if(response?.status === 200) {
                const blob = new Blob([response.data], { type: 'application/pdf' });
                const url = window.URL.createObjectURL(blob);

                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `statement-${id}.pdf`);
                document.body.appendChild(link);
                link.click();

                link.parentNode?.removeChild(link);
                window.URL.revokeObjectURL(url);
            }
        })
            .catch((error) => {
                const { response } = error;
                catchError(setError, response)
                setLoading(false)
            })

    }

    useEffect(() => {
        getStatement(setStatementData, setLoading, setError, id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    return (
        <div className="grid statement">
            <div className="statement wrapper-container">
                <Image
                    aria-hidden
                    src={`/images/logo.svg`}
                    alt="PayLink"
                    width={146}
                    height={44}
                    priority
                />
                <div className={`form-container ${error.status ? 'error' : ''}`}>
                    {isLoading ?
                        <div className="overlay">
                            <Loader />
                        </div> : error.status ?
                            <Error {...error}/>
                            :
                        <>
                            <div className="title">
                                <Image
                                    src={`/icons/ion_checkmark-circle.svg`}
                                    alt='Success'
                                    width={64}
                                    height={64}
                                    priority
                                />
                            </div>
                            <div className="text-center">{statementData.description}</div>
                            <div className='delimiter flex justify-between'>
                                <div></div>
                                <div className='border-dashed'></div>
                                <div></div>
                            </div>

                            <div className="details">
                                <div>{t('purpose')}</div>
                                <div>{statementData.requestType}</div>
                            </div>

                            <div className="details">
                                <div>{t('amount')}</div>
                                <div>{statementData.amount}</div>
                            </div>

                            <div className="details">
                                <div>{t('date')}</div>
                                <div>{statementData.dateTime}</div>
                            </div>

                            <div className="details">
                                <div>{t('orderID')}</div>
                                <div>{statementData.orderId}</div>
                            </div>

                            {Object.entries(statementData?.transactionDetails).map(([key, value]) => {
                                const isFilteredKey = ['customerEmail', 'customerName', 'customerMobile'].includes(key)
                                const localizedValue = getLocalizedAdditionalField(value, language).fieldValue;
                                const displayValue = isFilteredKey ? value : localizedValue;

                                return (isFilteredKey || localizedValue) ? (
                                    <div className="details" key={key}>
                                        <div>{t(key)}</div>
                                        <div>{displayValue}</div>
                                    </div>
                                ) : null;

                                })}

                            <div className='download'>
                                <button type='button' onClick={downloadStatement} className='flex'>
                                    <Image
                                        src={`/icons/download.svg`}
                                        alt='download'
                                        width={20}
                                        height={20}
                                        priority
                                    />
                                    {t('download')}
                                </button>
                            </div>
                            <Image
                                className='statement-border'
                                src={`/icons/statement-bottom.svg`}
                                alt='Success'
                                width={380}
                                height={64}
                                priority
                            />
                        </>
                    }
                </div>
            </div>
        </div>
    );
};

export default Statement;
