import axios from 'axios';

const API_KEY = '8136ba8b01aefdbdbe2c2b052ce72466';
const BASE_URL = 'http://api.weatherstack.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const weatherService = {
  getCurrentWeather: async (query) => {
    try {
      const response = await apiClient.get('/current', {
        params: { access_key: API_KEY, query },
      });
      if (response.data.error) throw new Error(response.data.error.info);
      return response.data;
    } catch (error) {
      if (error.response?.status === 429) throw new Error('API_LIMIT');
      throw error;
    }
  },

  getHistoricalWeather: async (query, date) => {
    try {
      const response = await apiClient.get('/historical', {
        params: { access_key: API_KEY, query, historical_date: date, hourly: 1 },
      });
      if (response.data.error) {
        if (response.data.error.code === 602 || response.data.error.code === 105) {
          throw new Error('PLAN_LIMIT');
        }
        throw new Error(response.data.error.info);
      }
      return response.data;
    } catch (error) {
      if (error.response?.status === 429) throw new Error('API_LIMIT');
      throw error;
    }
  },

  getMarineWeather: async (query) => {
    try {
      // For marine, we directly try the current endpoint first as marine is often a plan-limited separate endpoint
      // To save requests and avoid 429, we'll try one endpoint that is most likely to succeed
      const response = await apiClient.get('/current', {
        params: { access_key: API_KEY, query },
      });
      if (response.data.error) throw new Error(response.data.error.info);
      return response.data;
    } catch (error) {
      if (error.response?.status === 429) throw new Error('API_LIMIT');
      throw error;
    }
  },
};
