export const NEXT_PUBLIC_API_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT || "";

export const endpoints = {
    NEXT_PUBLIC_API_ENDPOINT,
    getPayment: `${NEXT_PUBLIC_API_ENDPOINT}payment/`, //{requestId}
    postPayment: `${NEXT_PUBLIC_API_ENDPOINT}payment/initiate-payment/`,// {id}
    getStatement: `${NEXT_PUBLIC_API_ENDPOINT}payment/statement/`,// {id}
    getStatementPDF: `${NEXT_PUBLIC_API_ENDPOINT}payment/statement-pdf/`,// {id}
    getExchangeRates: `${NEXT_PUBLIC_API_ENDPOINT}exchange-rate`,// {ISO code}
}
