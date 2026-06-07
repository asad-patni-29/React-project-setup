# React 19 + Vite + TypeScript - Production Ready Application

A production-ready React application built with the latest technologies and best practices.

## 🚀 Tech Stack

- **React 19** - Latest version of React
- **Vite** - Lightning fast build tool
- **TypeScript** - Type safety and better DX
- **Redux Toolkit** - State management
- **Redux Persist** - Persist Redux state
- **React Router v7** - Client-side routing
- **Axios** - HTTP client with interceptors
- **React Toastify** - Toast notifications
- **Tailwind CSS** - Utility-first CSS framework

## 📁 Project Structure

```
src/
├── app/                    # Redux store configuration
│   ├── store.ts           # Store setup with persist
│   └── rootReducer.ts     # Combined reducers
├── routes/                 # React Router configuration
│   └── AppRoutes.tsx      # Route definitions
├── middleware/             # API middleware
│   └── apiMiddleware.ts   # Axios instance with interceptors
├── services/               # API service layer
│   ├── api.ts             # Generic API methods
│   ├── authService.ts     # Auth API calls
│   └── userService.ts     # User API calls
├── redux/                  # Redux slices
│   ├── auth/              # Authentication slice
│   │   ├── authSlice.ts
│   │   ├── authThunk.ts
│   │   ├── authTypes.ts
│   │   └── authEndpoints.ts
│   └── users/             # Users slice
│       ├── userSlice.ts
│       ├── userThunk.ts
│       ├── userTypes.ts
│       └── userEndpoints.ts
├── components/            # React components
│   ├── common/           # Reusable components
│   └── layout/           # Layout components
├── pages/                # Page components
│   ├── Home/
│   ├── Login/
│   ├── Users/
│   └── NotFound/
├── hooks/                # Custom hooks
│   ├── useAppDispatch.ts
│   └── useAppSelector.ts
├── enums/                # TypeScript enums
│   └── HttpMethodType.ts
├── types/                # TypeScript types
│   └── index.ts
├── utils/                # Utility functions
│   └── index.ts
├── constants/            # Constants and config
│   └── index.ts
├── assets/               # Static assets
├── App.tsx              # Root component
└── main.tsx             # Entry point
```

## 🎯 Key Features

### 1. **Generic API Service Layer**
- Reusable `GET()`, `POST()`, `PUT()`, `PATCH()`, `DELETE()` methods
- Type-safe with TypeScript generics
- Centralized error handling

### 2. **Axios Middleware**
- Automatic token injection
- Global error handling for 401, 403, 404, 500
- Request/Response logging in development
- Timeout handling

### 3. **Redux Toolkit Architecture**
- Async thunks with `createAsyncThunk`
- Loading, success, and error states
- Type-safe with RootState and AppDispatch
- Redux Persist for auth state

### 4. **Routing Structure**
- Public routes (Home, Login)
- Protected routes (Users)
- Layout routes with Header/Footer
- 404 Not Found page

### 5. **Authentication Flow**
- Login with JWT token
- Persisted auth state
- Protected routes
- Automatic token refresh
- Logout functionality

### 6. **Toast Notifications**
- Success and error messages
- Configurable position and duration
- Integration with API responses

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd React-setup
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
Create a `.env` file in the root:
```env
VITE_API_BASE_URL=https://dummyjson.com
VITE_API_TIMEOUT=10000
```

4. **Run development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

6. **Preview production build**
```bash
npm run preview
```

## 📚 Usage Examples

### Making API Calls

```typescript
// Using the generic API service
import { GET, POST } from '@/services/api';

// GET request
const response = await GET({
  URL: '/users',
  params: { page: 1, limit: 10 }
});

// POST request
const response = await POST({
  URL: '/users/add',
  data: { firstName: 'John', lastName: 'Doe' }
});
```

### Creating Async Thunks

```typescript
export const getUsersAsyncThunk = createAsyncThunk(
  'users/getUsers',
  async (params, { rejectWithValue }) => {
    try {
      const response = await getUsersApi(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(formatErrorMessage(error));
    }
  }
);
```

### Using Redux Hooks

```typescript
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  const { users, isLoading } = useAppSelector((state) => state.users);
  
  useEffect(() => {
    dispatch(getUsersAsyncThunk());
  }, [dispatch]);
};
```

## 🔒 Authentication

Demo credentials for testing:
- **Username**: `emilys`
- **Password**: `emilyspass`

## 🎨 Tailwind CSS

The project uses Tailwind CSS with custom configurations:
- Custom color palette
- Reusable component classes (`.btn-primary`, `.card`, `.input-field`)
- Responsive design utilities
- Custom font family (Inter)

## 📝 TypeScript Configuration

- **Strict mode enabled** for maximum type safety
- Path aliases configured (`@/*` → `./src/*`)
- No unused variables/parameters allowed
- Comprehensive type definitions

## 🧪 Code Quality

- **TypeScript** for type safety
- **ESLint** for code linting
- Clean code architecture
- Feature-based folder structure
- Separation of concerns

## 🚦 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | API base URL | https://dummyjson.com |
| `VITE_API_TIMEOUT` | Request timeout (ms) | 10000 |

## 📦 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ using React 19 + Vite + TypeScript

---

**Happy Coding! 🚀**
