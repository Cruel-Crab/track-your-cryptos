// Centralize API config and avoid code repetition

const API_BASE_URL = 'https://coinranking1.p.rapidapi.com';
const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST;

const currencyUuid = {
    "INR": "6mUvpzCc2lFo",
    "USD": "yhjMzLPhuIDl"
}

const getHeaders = () => ({
    'x-rapidapi-key': RAPIDAPI_KEY,
    'x-rapidapi-host': RAPIDAPI_HOST,
});

export const CoinList = (currency) => {
    const options = {
        method: 'GET',
        url: `${API_BASE_URL}/coins`,
        params: {
            referenceCurrencyUuid: currencyUuid[currency],
            timePeriod: '24h',
            orderBy: 'marketCap',
            orderDirection: 'desc',
            limit: '100',
            offset: '0'
        },
        headers: getHeaders(),
    };
    return options;
}

export const SingleCoin = (id, currency) => {
    const options = {
        method: 'GET',
        url: `${API_BASE_URL}/coin/${id}`,
        params: {
            referenceCurrencyUuid: currencyUuid[currency],
        },
        headers: getHeaders(),
    };
    return options;
}
export const PriceHistory = (id, days = "30d", currency) => {
    const options = {
        method: 'GET',
        url: `${API_BASE_URL}/coin/${id}/history`,
        params: {
            referenceCurrencyUuid: currencyUuid[currency],
            timePeriod: days
        },
        headers: getHeaders(),
    };


    return options;
}

export const TrendingCoins = (currency) => {
    const options = {
        method: 'GET',
        url: `${API_BASE_URL}/coins/trending`,
        params: {
            referenceCurrencyUuid: currencyUuid[currency],
            timePeriod: '24h',
            limit: '50',
            offset: '0'
        },
        headers: getHeaders(),
    };
    return options;
}