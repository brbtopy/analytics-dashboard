import { api } from './api';
import type { AnalyticsData } from '../types/analytics.js';

export const analyticsService = {
  async getAnalyticsData(): Promise<AnalyticsData> {
    try {
      const response = await api.get('/analytics');
      return response.data;
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      throw error;
    }
  },

  async getMetrics() {
    try {
      const response = await api.get('/analytics/metrics');
      return response.data;
    } catch (error) {
      console.error('Error fetching metrics:', error);
      throw error;
    }
  },

  async getTimeSeriesData() {
    try {
      const response = await api.get('/analytics/timeSeries');
      return response.data;
    } catch (error) {
      console.error('Error fetching time series data:', error);
      throw error;
    }
  },

  async getCategoryData() {
    try {
      const response = await api.get('/analytics/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching category data:', error);
      throw error;
    }
  },
};