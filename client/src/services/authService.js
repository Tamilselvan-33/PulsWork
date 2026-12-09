import api from './api';

const persistToken = (data) => {
    if (data?.token) {
        localStorage.setItem('token', data.token);
    }
    return data;
};

export const signup = async ({ name, email, password }) => {
    const { data } = await api.post('/auth/signup', { name, email, password });
    return persistToken(data);
};

export const login = async ({ email, password }) => {
    const { data } = await api.post('/auth/login', { email, password });
    return persistToken(data);
};

export const logout = async () => {
    try {
        const { data } = await api.post('/auth/logout');
        return data;
    } finally {
        localStorage.removeItem('token');
    }
};

export const getCurrentUser = async () => {
    const { data } = await api.get('/auth/me');
    return data;
};
