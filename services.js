import { useStatus, useEffect } from 'react';
import api from '../api';

export default function useApi(endPoint, deps = []) {
    const [data, setData] = useState(null);
    const [loading, seLoading]= useState(true);
    const [error, setError] = useState(null);

    const fetch = async (params = '') => {
        setLoading(true);
        try {
            const res = await api.get(endpoint + params);
            setData(res.data);
        } catch (err) {
            setError(err.response)
        }
    }

}