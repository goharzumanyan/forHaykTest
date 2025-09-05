import { endpoints } from "@/configs";
import axios from "axios";
import {Dispatch, SetStateAction} from "react";
import {errorValues, linkDataValues, statementValues} from "@/enums";
import {Metadata} from "next";

export const catchError = (
    setError: Dispatch<SetStateAction<typeof errorValues>>,
    response: {data?: {Code?: string, Language: string}}) => {
    if (response?.data?.Code === 'soldout') {
        setError({status: true, image: 'empty-box', text: 'soldOut', language: response?.data?.Language || ''});
    } else if (response?.data?.Code === 'link-unavailable') {
        setError({status: true, image: 'empty-browser', text: 'unavailableLink', language: response?.data?.Language || ''})
    } else {
        setError({status: true, image: 'error-browser', text: 'technical', language: response?.data?.Language || ''})
    }
}


export const getLocalizedAdditionalField = (additionalField: string, language: string) => {
    try {
        const { FieldValue, FieldCaptions } = JSON.parse(additionalField);

        if (!FieldValue || !Array.isArray(FieldCaptions)) return {};

        const caption: string = FieldCaptions.find((item: {Language: string, Caption: string}) => item.Language === language)?.Caption ;

        return { caption, fieldValue: FieldValue };
    } catch {
        return {};
    }
};
export const getPayment = (
    language: string,
    setLoading: Dispatch<SetStateAction<boolean>>,
    setLinkData: Dispatch<SetStateAction<typeof linkDataValues>>,
    setError: Dispatch<SetStateAction<typeof errorValues>>,
    setShowInfo: Dispatch<SetStateAction<boolean>>,
    setPartnerLogo: Dispatch<SetStateAction<string>>,
    id: string | null,
    onSuccess: (lang: string) => void) => {
    axios
        .get(`${endpoints.getPayment}${id}`)
        .then((response) => {
            if (response?.status === 200 && response?.data) {
                const logoPath = response.data?.partnerId ? `/partners/${response.data?.partnerId}.svg` : ''
                setLinkData(response.data);
                setShowInfo(!response.data?.allowAnonymous);
                setPartnerLogo(logoPath)
                onSuccess(!language?.length ? response.data?.language : language)
            }
        })
        .catch((error) => {
            const { response } = error;
            if(response) catchError(setError, response)
            setLoading(false);
        });
};

export const getStatement = (
    setStatementData: Dispatch<SetStateAction<typeof statementValues>>,
    setLoading: Dispatch<SetStateAction<boolean>>,
    setError: Dispatch<SetStateAction<typeof errorValues>>,
    id: string | null) => {
    axios
        .get(`${endpoints.getStatement}${id}`)
        .then((response) => {
            if (response?.status === 200 && response?.data) {
                setStatementData(response.data);
                setLoading(false);
            }
        })
        .catch((error) => {
            const { response } = error;
            catchError(setError, response)
            setLoading(false);
        });
};

export async function generateMetadata({
                                           searchParams,
                                       }: {
    searchParams: Promise<{ id?: string }>;
}): Promise<Metadata> {
    const defaultMeta = {
        title: "PayLink",
        openGraph: {
            title: "PayLink",
            images: [
                {
                    url: "/icons/preview.png",
                    width: 800,
                    height: 600,
                    alt: "SEO Image",
                },
            ],
        },
    };
    const resolvedSearchParams = await searchParams;
    const id = resolvedSearchParams.id;

    if (!id) {
        return defaultMeta;
    }

    try {
        const response = await fetch(`${endpoints.getPayment}${id}`, {
            cache: "no-store",
            next: { revalidate: 0 }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch metadata");
        }

        const data = await response.json();

        return {
            title: "PayLink",
            openGraph: {
                title: data.requestName || "PayLink",
                images: [
                    {
                        url: data.imageUrl || "",
                        width: 800,
                        height: 600,
                        alt: "SEO Image",
                    },
                ],
            },
        };
    } catch (error) {
        console.error("❌ Metadata fetch error:", error);

        return defaultMeta;
    }
}

