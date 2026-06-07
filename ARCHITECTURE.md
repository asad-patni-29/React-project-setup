# Architecture Documentation

## 📐 System Architecture Overview

This application follows enterprise-level architecture patterns with clean separation of concerns and scalability in mind.

## 🗂️ Folder Structure Explained

### `/src/app/` - Redux Store Configuration
- **store.ts** - Central Redux store with persist configuration
- **rootReducer.ts** - Combines all slice reducers

### `/src/redux/` - State Management Slices
Each feature has its own folder with:
- **Slice** - State definition and reducers
- **Thunks** - Async actions with createAsyncThunk
- **Types** - TypeScript interfaces
- **Endpoints** - API endpoint constants

### `/src/services/` - API Service Layer
- **api.ts** - Generic HTTP methods (GET, POST, PUT, PATCH, DELETE)
- **[feature]Service.ts** - Feature-specific API calls

### `/src/middleware/` - Axios Configuration
- **apiMiddleware.ts** - Axios instance with interceptors
  - Request interceptor: Adds auth token
  - Response interceptor: Global error handling

### `/src/routes/` - Routing Configuration
- **AppRoutes.tsx** - React Router v7 configuration
  - Public routes
  - Protected routes
  - Layout routes

### `/src/components/` - Reusable Components
- **common/** - Shared components (Loader, ProtectedRoute)
- **layout/** - Layout components (Header, Footer, MainLayout)

### `/src/pages/` - Page Components
Each page has its own folder with related components

### `/src/hooks/` - Custom Hooks
- **useAppDispatch.ts** - Typed Redux dispatch hook
- **useAppSelector.ts** - Typed Redux selector hook

### `/src/types/` - TypeScript Types
Global type definitions and interfaces

### `/src/enums/` - TypeScript Enums
- **HttpMethodType.ts** - HTTP method constants

### `/src/utils/` - Utility Functions
Helper functions for common operations

### `/src/constants/` - Application Constants
- API configuration
- Storage keys
- HTTP status codes
- Toast configuration

## 🔄 Data Flow

```
User Action
    ↓
Component (Dispatch Thunk)
    ↓
Redux Thunk (Async Action)
    ↓
Service Layer (API Call)
    ↓
API Middleware (Axios with Interceptors)
    ↓
Backend API
    ↓
Response → Middleware → Thunk → Redux Store
    ↓
Component Re-renders with New State
```

## 🎯 Key Design Patterns

### 1. Generic API Service Pattern
```typescript
// Single generic makeApi method
const makeApi = async <T>(method: HttpMethodType, config: ApiRequestConfig) => {
  // Handle all HTTP methods in one place
};

// Exported convenience methods
export const GET = <T>(config) => makeApi<T>(HttpMethodType.GET, config);
export const POST = <T>(config) => makeApi<T>(HttpMethodType.POST, config);
// ... etc
```

**Benefits:**
- DRY principle
- Type-safe with generics
- Easy to maintain
- Consistent API across the app

### 2. Redux Slice Pattern
```typescript
// Initial State with loading, error, success
const initialState: UserState = {
  users: [],
  isLoading: false,
  error: null,
  success: false,
};

// Slice with extraReducers for async thunks
const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: { /* sync actions */ },
  extraReducers: (builder) => {
    builder
      .addCase(getUsersAsyncThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUsersAsyncThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload.users;
      })
      .addCase(getUsersAsyncThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});
```

**Benefits:**
- Predictable state transitions
- Easy loading/error handling
- Type-safe actions and state

### 3. Service Layer Pattern
```typescript
// Service uses generic API methods
export const getUsersApi = (params?: GetUsersParams) => {
  return GET<UsersResponse>({
    URL: UserEndpoints.getAll,
    params,
  });
};
```

**Benefits:**
- Separation of concerns
- Reusable across thunks
- Easy to test
- Centralized API logic

### 4. Protected Route Pattern
```typescript
const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};
```

**Benefits:**
- Route-level access control
- Clean route configuration
- Easy to extend

## 🔒 Authentication Flow

1. User submits login form
2. `loginAsyncThunk` dispatched
3. API call to `/auth/login`
4. Token received and stored in localStorage
5. User data stored in Redux (persisted)
6. Redux persist saves auth state
7. Protected routes now accessible
8. Token automatically added to all requests via interceptor

## 🛡️ Error Handling Strategy

### 1. API Middleware Level
```typescript
// Response interceptor catches all API errors
apiClient.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status;
    
    switch (status) {
      case 401: // Unauthorized - clear auth and redirect
      case 403: // Forbidden - show toast
      case 404: // Not Found - show toast
      case 500: // Server Error - show toast
      // Handle timeouts and network errors
    }
    
    return Promise.reject(error);
  }
);
```

### 2. Thunk Level
```typescript
export const getUsersAsyncThunk = createAsyncThunk(
  'users/getUsers',
  async (params, { rejectWithValue }) => {
    try {
      const response = await getUsersApi(params);
      return response.data;
    } catch (error) {
      const message = formatErrorMessage(error);
      return rejectWithValue(message);
    }
  }
);
```

### 3. Component Level
```typescript
const { users, isLoading, error } = useAppSelector(state => state.users);

if (isLoading) return <Loader />;
if (error) return <ErrorMessage error={error} />;
return <UsersList users={users} />;
```

## 📊 State Management Structure

```typescript
RootState {
  auth: {
    user: AuthUser | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    error: string | null,
    success: boolean
  },
  users: {
    users: User[],
    selectedUser: User | null,
    total: number,
    skip: number,
    limit: number,
    isLoading: boolean,
    error: string | null,
    success: boolean
  }
}
```

## 🔧 Configuration Management

### Environment Variables
```env
VITE_API_BASE_URL=https://dummyjson.com
VITE_API_TIMEOUT=10000
```

### Constants File
All configuration centralized in `/src/constants/index.ts`:
- API configuration
- Storage keys
- HTTP status codes
- Toast configuration

## 🎨 Styling Strategy

### Tailwind CSS v4
- Utility-first approach
- Custom CSS for complex components
- Responsive design built-in
- Dark mode ready (not implemented yet)

### Component Classes
```css
.btn-primary { /* Custom button styles */ }
.card { /* Custom card styles */ }
.input-field { /* Custom input styles */ }
```

## 🚀 Performance Optimizations

1. **Code Splitting** - React.lazy for route-based splitting
2. **Redux Persist** - Only persist auth state
3. **Debounced Search** - Prevent excessive API calls
4. **Memoization** - Use React.memo for expensive renders
5. **Tree Shaking** - Vite automatically removes unused code

## 🧪 Testing Strategy (To Implement)

### Unit Tests
- Utility functions
- Redux reducers
- Custom hooks

### Integration Tests
- API service layer
- Redux thunks
- Component interactions

### E2E Tests
- Critical user flows
- Authentication
- CRUD operations

## 📈 Scalability Considerations

### Adding New Features

1. **Create Redux Slice**
   ```
   /src/redux/[feature]/
   ├── [feature]Slice.ts
   ├── [feature]Thunk.ts
   ├── [feature]Types.ts
   └── [feature]Endpoints.ts
   ```

2. **Create Service**
   ```typescript
   // /src/services/[feature]Service.ts
   export const get[Feature]Api = (params) => {
     return GET<[Feature]Response>({
       URL: [Feature]Endpoints.getAll,
       params,
     });
   };
   ```

3. **Add to Root Reducer**
   ```typescript
   const rootReducer = combineReducers({
     auth: authReducer,
     users: userReducer,
     [feature]: [feature]Reducer, // Add new reducer
   });
   ```

4. **Create Components/Pages**
   Follow existing structure

## 🔐 Security Best Practices

1. **Token Storage** - localStorage with expiration
2. **HTTP-Only Cookies** - Consider for production
3. **CSRF Protection** - Implement for state-changing operations
4. **Input Validation** - Both client and server side
5. **XSS Prevention** - React escapes by default
6. **Secure Headers** - Configure in production server

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexbox and Grid for layouts
- Responsive typography

## 🌐 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features
- No IE11 support

## 🔄 Future Enhancements

1. **React Query** - Consider for server state management
2. **Web Sockets** - Real-time updates
3. **PWA** - Offline support
4. **i18n** - Internationalization
5. **Dark Mode** - Theme switching
6. **Analytics** - User behavior tracking
7. **Error Boundary** - Global error handling
8. **Suspense** - Better loading states
