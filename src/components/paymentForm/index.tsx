"use client"

import React, {useEffect, useRef, useState} from 'react';
import {Formik, Form, Field, ErrorMessage} from 'formik';
import {useTranslations} from 'next-intl';
import {useRouter, usePathname, useSearchParams} from 'next/navigation';
import axios from "axios";
import Image from "next/image";

import Footer from "../footer";
import Header from "../header";
import Loader from "../loader";
import Error from "../error";

import {catchError, getPayment} from "@/helpers/methods";
import {validationSchema} from "./validation";
import {currencies, errorValues, linkDataValues, payment, paymentOptions} from "@/enums";
import {endpoints} from "@/configs";
import './style.css'
import Calculator from "@/components/modal/calculator";
import PhoneInput from "react-phone-input-2";
import 'react-phone-input-2/lib/high-res.css';
import Payments from "@/components/modal/payments";

type ExchangeRate = {  currency: string; rate: number };

const PaymentForm = () => {
    const [isLoading, setLoading] = useState(true)
    const [partnerLogo, setPartnerLogo] = useState('')
    const [error, setError] = useState(errorValues)
    const [linkData, setLinkData] = useState(linkDataValues)
    const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>([]);
    const [quantity, setQuantity] = useState(1)
    const [showInfo, setShowInfo] = useState(true);
    const [isCalculatorOpen, setCalculatorOpen] = useState(false);
    const [isPaymentsOpen, setPaymentsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');
    const [width, setWidth] = useState<number>(52);
    const [content, setContent] = useState('');
    const t = useTranslations();
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const id = searchParams.get("id");
    const pathSegments = pathname.split("/");
    const language = ['hy', 'ru', 'en', 'fr'].includes(pathSegments[1]) ? pathSegments[1] : ''

    const span = useRef<HTMLDivElement>(null);

    const handleToggle = () => setShowInfo(prev => !prev);
    const handleIncrement = () => setQuantity(prev => prev + 1);
    const handleDecrement = () => setQuantity(prev => Math.max(prev - 1, 1));
    const handleSelectPayment = (id: string) => setSelectedOption(id);
    const handleError = () => setPartnerLogo('');
    const submitForm = (values: typeof payment) => {
        setLoading(true)

        axios.post(`${endpoints.postPayment}`, {
            ...values,
            requestId: id,
            amount: linkData.isFlexible ? values?.amount : linkData.amount,
            quantity: quantity,
            anonymous: !showInfo,
            paymentSystem: selectedOption,
            language: pathname.split("/")[1] || 'hy'
        })
            .then((response) => {
                if (response?.status === 200 && response?.data?.redirectUrl) {
                    window.location.href = response?.data?.redirectUrl;
                } else {
                    setLoading(false)
                }
            })
            .catch((error) => {
                const {response} = error;
                catchError(setError, response)
                setLoading(false)
            })
    }

    useEffect(() => {
        axios.get(endpoints.getExchangeRates).then((response) => {
            if (response?.status === 200) {
                setExchangeRates(response?.data)
            } else {
                setLoading(false)
            }
        })
            .catch((error) => {
                const {response} = error;
                catchError(setError, response)
                setLoading(false)
            })

        getPayment(language, setLoading, setLinkData, setError, setShowInfo, setPartnerLogo, id, (lang) => {
            pathSegments[1] = lang
            const newPath = pathSegments.join("/");

            router.replace(`${newPath.includes('payment') ? newPath : `${newPath}/payment`}?${searchParams}`);
            if (language.length) setTimeout(() => setLoading(false), 200)
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const changeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = event.target.value;
        const formatted = rawValue.replace(/[^\d,]/g, '');
        setContent(formatted);
    };

    useEffect(() => {
        if (span.current) {
            setWidth(span.current.offsetWidth + 52);
        }
    }, [content]);

    useEffect(() => {
        if (linkData?.paymentSystems.length) {
            setSelectedOption(linkData?.paymentSystems.includes('VPOS') ? 'VPOS' : linkData?.paymentSystems[0]);
        }
    }, [linkData]);

    return (
        <>
            <div className="grid">
                {/*eslint-disable-next-line @typescript-eslint/ban-ts-comment*/}
                {/*@ts-expect-error*/}
                <Header lang={!error.status && linkData.language?.length} partnerLogo={partnerLogo}
                        onError={handleError}/>
                <div className='wrapper-container'>
                    <div className={`form-container ${error.status ? 'error' : ''} ${!linkData.isDefaultImage ? 'hasImage' : ''}`}>
                        {isLoading ?
                            <div className='overlay'>
                                <Loader/>
                            </div> : error.status ?
                                <Error {...error}/> :
                                <>
                                    {!linkData.isDefaultImage && <div className='link-img'>
                                        <img
                                            src={linkData.imageUrl ?? ''}
                                            alt='Image'
                                        />
                                    </div>}
                                    <div className='title'>{linkData.requestName}</div>
                                    <Formik
                                        key={showInfo ? 'show' : 'hide'}
                                        initialValues={payment}
                                        enableReinitialize
                                        validationSchema={validationSchema(t, showInfo, linkData.isFlexible, linkData.amountMin, linkData.amountMax, linkData.paymentFields, selectedOption)}
                                        onSubmit={submitForm}
                                    >
                                        {({errors, isSubmitting}) => (
                                            <Form>
                                                <div
                                                    className={`form-group amount ${!linkData?.isFlexible ? 'not-flexible' : 'flexible'}`}>
                                                    <div className='flex'>
                                                        {linkData?.isFlexible ?
                                                            <Field name="amount">
                                                                {/* eslint-disable @typescript-eslint/no-explicit-any */}
                                                                {({form}: { form: any }) => (
                                                                    <>
                                                                        <span className='text-bold' id="hide"
                                                                              ref={span}>{content}</span>
                                                                        <input
                                                                            className="text-bold"
                                                                            name="amount"
                                                                            type="text"
                                                                            style={{width: `${width}px`}}
                                                                            autoFocus
                                                                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                                                                changeHandler(event)
                                                                                form.setFieldValue('amount', event.target.value ?? '')
                                                                            }}
                                                                            placeholder={'0'}
                                                                        />
                                                                    </>
                                                                )}
                                                            </Field> :
                                                            <div className='text-bold'>{(quantity * linkData.amount).toLocaleString('en-US')}</div>
                                                        }
                                                        <div className='flex'>
                                                            {/*eslint-disable-next-line @typescript-eslint/ban-ts-comment*/}
                                                            {/*@ts-expect-error*/}
                                                            <div className='currency'>{currencies[linkData.currency]}</div>

                                                            <Image
                                                                className='calculator'
                                                                src={`/icons/info.svg`}
                                                                alt='Calculator'
                                                                width={22}
                                                                height={22}
                                                                priority
                                                                onClick={() => setCalculatorOpen(prevState => !prevState)}
                                                            />
                                                            {!linkData?.isFlexible ?
                                                                <>
                                                                    {(isCalculatorOpen || isPaymentsOpen) && (
                                                                        <div className='modal-overlay'/>)}

                                                                    <Calculator
                                                                        isOpen={isCalculatorOpen}
                                                                        openModal={setCalculatorOpen}
                                                                        /* @ts-expect-error: Calculator expects props not typed correctly yet */
                                                                        exchangeRate={exchangeRates}
                                                                        amount={quantity * linkData.amount}
                                                                        /*eslint-disable-next-line @typescript-eslint/ban-ts-comment*/
                                                                        /*@ts-expect-error*/
                                                                        currency={currencies[linkData.currency]}
                                                                    />

                                                                </> : null}
                                                        </div>
                                                    </div>
                                                    {linkData.isFlexible ? errors["amount"]?.length ?
                                                        <div className='error-message'>{errors["amount"]}</div> :
                                                        <div className='text-center'>{t('flexibleAmountLimit')}{linkData.amountMin.toLocaleString('en-US')}-{linkData.amountMax.toLocaleString('en-US')}</div> : null}


                                                    {linkData?.isFlexible ?
                                                        <>
                                                            {(isCalculatorOpen || isPaymentsOpen) && (
                                                                <div className='modal-overlay'/>)}

                                                            <Calculator
                                                                isOpen={isCalculatorOpen}
                                                                openModal={setCalculatorOpen}
                                                                /* @ts-expect-error: Calculator expects props not typed correctly yet */
                                                                exchangeRate={exchangeRates}
                                                                amount={Number(content)}
                                                                /*eslint-disable-next-line @typescript-eslint/ban-ts-comment*/
                                                                /*@ts-expect-error*/
                                                                currency={currencies[linkData.currency]}
                                                            />
                                                        </> : null}
                                                    {linkData.availableCount > 1 && !linkData?.isFlexible && !linkData.isSubscription &&
                                                        <>
                                                            <div className='quantity'>
                                                                <button type='button' className='counter'
                                                                        onClick={handleDecrement}
                                                                        disabled={quantity <= 1}>
                                                                    <Image
                                                                        src={`/icons/minus.svg`}
                                                                        alt='decrement'
                                                                        width={18}
                                                                        height={18}
                                                                        priority
                                                                    />
                                                                </button>
                                                                <input
                                                                    type="text"
                                                                    value={quantity ?? ''}
                                                                    disabled
                                                                />
                                                                <button type='button' className='counter'
                                                                        onClick={handleIncrement}
                                                                        disabled={quantity >= linkData.availableCount}>
                                                                    <Image
                                                                        src={`/icons/plus.svg`}
                                                                        alt='increment'
                                                                        width={18}
                                                                        height={18}
                                                                        priority
                                                                    />
                                                                </button>
                                                            </div>
                                                            {linkData.availableCount && (quantity > linkData.availableCount) &&
                                                                <div
                                                                    className='text-center error-message'>{t('quantity')}{' '}{linkData.availableCount}</div>}
                                                        </>}
                                                </div>

                                                {linkData?.allowAnonymous &&
                                                    <div className="form-group anonymous">
                                                        <div className='flex'>
                                                            <Image
                                                                src={`/icons/anonymous.svg`}
                                                                alt='Anonymous'
                                                                width={32}
                                                                height={32}
                                                                priority
                                                            />
                                                            <div>
                                                                <div className='secondary-text'>{t('anonymous')}</div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className={`toggle-container  ${!showInfo ? 'anonymous' : ''}`}
                                                            onClick={handleToggle}>
                                                            <div className={`toggleButton ${!showInfo ? 'anonymous' : ''}`}></div>
                                                        </div>
                                                    </div>
                                                }
                                                {(showInfo || !linkData?.allowAnonymous) && (
                                                    <>
                                                        {['CustomerName', 'CustomerEmail', 'CustomerMobile', 'AdditionalField'].map((fieldKey) => {
                                                            const _field = linkData?.paymentFields.find(
                                                                (f: {fieldName: string, fieldCaptions: [{"language": "string", "caption": "string"
                                                            }]}) => f.fieldName === fieldKey);
                                                            if (!_field) return null;

                                                            if (fieldKey === 'CustomerName' || fieldKey === 'CustomerEmail') {
                                                                return (
                                                                    <div key={fieldKey} className="form-group flex-column-reverse">
                                                                        <ErrorMessage className="error-message" name={fieldKey} component="div" />
                                                                        <Field
                                                                            name={fieldKey}
                                                                            type="text"
                                                                        />
                                                                        <label>{t(fieldKey)}</label>
                                                                    </div>
                                                                );
                                                            }

                                                            if (fieldKey === 'CustomerMobile') {
                                                                return (
                                                                    <div key={fieldKey} className="form-group flex-column-reverse">
                                                                        <ErrorMessage className="error-message" name={fieldKey} component="div" />
                                                                        <Field name={fieldKey}>
                                                                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                                                            {({ field, form }: { field: any; form: any }) => (
                                                                                <PhoneInput
                                                                                    country="am"
                                                                                    value={field.value || ''}
                                                                                    onChange={(value) =>
                                                                                        form.setFieldValue(fieldKey, value ?? '')
                                                                                    }
                                                                                    inputProps={{
                                                                                        name: field.name,
                                                                                        onBlur: field.onBlur,
                                                                                    }}
                                                                                />
                                                                            )}
                                                                        </Field>
                                                                        <label>{t(fieldKey)}</label>
                                                                    </div>
                                                                );
                                                            }

                                                            if (fieldKey === 'AdditionalField') {
                                                                /* @ts-expect-error: _field expects props which can be empty */
                                                                const label = _field.fieldCaptions.find((option: {"language": "string", "caption": "string"
                                                                }) => option.language === language)?.caption;
                                                                return (
                                                                    <div key={fieldKey} className="form-group flex-column-reverse">
                                                                        <ErrorMessage className="error-message" name={fieldKey} component="div" />
                                                                        <Field
                                                                            name={fieldKey}
                                                                            type="text"
                                                                        />
                                                                        <label>{label}</label>
                                                                    </div>
                                                                );
                                                            }

                                                            return null;
                                                        })}
                                                    </>
                                                )}


                                                <div className="form-group paymentSystem flex-column-reverse">
                                                    <ErrorMessage className="error-message" name='paymentSystem' component="div" />
                                                    <Field name='paymentSystems'>
                                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                                        {({ form }: { form: any }) => (
                                                            <Payments
                                                                isOpen={isPaymentsOpen}
                                                                openModal={setPaymentsOpen}
                                                                selectedOption={selectedOption}
                                                                handleSelectPayment={handleSelectPayment}
                                                                form={form}
                                                                paymentSystems={linkData?.paymentSystems}
                                                            />
                                                        )}
                                                    </Field>
                                                    <div onClick={() => setPaymentsOpen(prev => !prev)}>
                                                        {paymentOptions.filter(option => option.value === selectedOption)
                                                            .map((option, index) => (
                                                                <div key={index} className='flex'>
                                                                    <Image
                                                                        src={`/icons/paymentSystems/${option.id}.svg`}
                                                                        alt={option.label}
                                                                        width={24}
                                                                        height={24}
                                                                        priority
                                                                    />
                                                                    {option.label}
                                                                    <Image
                                                                        src={`/icons/select.svg`}
                                                                        alt='select'
                                                                        width={20}
                                                                        height={20}
                                                                        priority
                                                                    />

                                                                </div>
                                                            ))}
                                                    </div>
                                                    <label>{t('paymentMethod')}</label>
                                                </div>
                                                <div className='button-container'>
                                                    <button type="submit" disabled={isSubmitting}>{t('continue')}</button>
                                                    <Footer/>
                                                </div>
                                            </Form>
                                        )}
                                    </Formik>
                                </>}
                    </div>
                    <Footer/>
                </div>

            </div>
        </>
    );
}

export default PaymentForm;
