// Example Service - API calls go here
import apiClient from '@/middleware/apiMiddleware';
import { ExampleItem } from '../redux/example/exampleTypes';

export const exampleService = {
  // GET request example
  getItems: async (): Promise<ExampleItem[]> => {
    const response = await apiClient.get('/items');
    return response.data;
  },

  // POST request example
  createItem: async (item: Omit<ExampleItem, 'id'>): Promise<ExampleItem> => {
    const response = await apiClient.post('/items', item);
    return response.data;
  },

  // PUT request example
  updateItem: async (id: number, item: Partial<ExampleItem>): Promise<ExampleItem> => {
    const response = await apiClient.put(`/items/${id}`, item);
    return response.data;
  },

  // DELETE request example
  deleteItem: async (id: number): Promise<void> => {
    await apiClient.delete(`/items/${id}`);
  },
};
