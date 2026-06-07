// Example Async Thunk - Handles async operations
import { createAsyncThunk } from '@reduxjs/toolkit';
import { exampleService } from '../../services/exampleService';
import { ExampleItem } from './exampleTypes';

// Fetch all items
export const fetchItems = createAsyncThunk(
  'example/fetchItems',
  async (_, { rejectWithValue }) => {
    try {
      const data = await exampleService.getItems();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch items');
    }
  }
);

// Create a new item
export const createItem = createAsyncThunk(
  'example/createItem',
  async (item: Omit<ExampleItem, 'id'>, { rejectWithValue }) => {
    try {
      const data = await exampleService.createItem(item);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create item');
    }
  }
);

// Update an item
export const updateItem = createAsyncThunk(
  'example/updateItem',
  async ({ id, item }: { id: number; item: Partial<ExampleItem> }, { rejectWithValue }) => {
    try {
      const data = await exampleService.updateItem(id, item);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update item');
    }
  }
);

// Delete an item
export const deleteItem = createAsyncThunk(
  'example/deleteItem',
  async (id: number, { rejectWithValue }) => {
    try {
      await exampleService.deleteItem(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete item');
    }
  }
);
