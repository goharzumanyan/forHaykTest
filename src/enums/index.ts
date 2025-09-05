export const errorValues = {
    status: false,
    image: '',
    text: '',
    language: ''
}
export const payment = {
    requestId: '',
    amount: '',
    quantity: 0,
    anonymous: true,
    CustomerName: null,
    CustomerEmail: null,
    CustomerMobile: null,
    AdditionalField: null,
    paymentSystem: '',
    language: ''
};


export const linkDataValues = {
    allowAnonymous: false,
    requestId: '',
    requestName: '',
    isFlexible: true,
    amount: 0,
    amountMin: 0,
    amountMax: 0,
    quantity: 0,
    availableCount: 0,
    currency: 'AMD',
    partnerId: '',
    paymentSystems: [''],
    language: '',
    imageUrl: '',
    isDefaultImage: false,
    isSubscription: false,
    paymentFields: [],
};

export const statementValues = {
    requestType: '',
    orderId: 0,
    amount: '',
    dateTime: '',
    description: '',
    transactionDetails: {
        additionalProp1: '',
        additionalProp2: '',
        additionalProp3: ''
    }
};

export const currencies = {
    'AMD': 'AMD',
    'USD': 'USD',
    'RUR': 'RUB',
    'EUR': 'EUR'
};

export const paymentOptions = [
    { id: 'card', label: 'Card', value: 'VPOS' },
    { id: 'mypay', label: 'MyPay', value: 'MYAMERIAPAY' },
    { id: 'telcell', label: 'Telcell', value: 'TELCELL' },
    { id: 'idram', label: 'Idram', value: 'IDRAM' },
    { id: 'fastshift', label: 'Fastshift', value: 'FASTSHIFT' }
];

export const languages = [
    { id: 'hy', label: 'Armenian', name: 'Հայերեն', currency: 'AMD', icon: '֏' },
    { id: 'en', label: 'English', name: 'English', currency: 'USD', icon: '$'  },
    { id: 'fr', label: 'French', name: 'Français', currency: 'EUR', icon: '€'  },
    { id: 'ru', label: 'Russian', name: 'Русский', currency: 'RUB', icon: '₽'  },
];
