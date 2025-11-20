# Redux Store Structure

This project uses Redux Toolkit with a modular slice-based architecture. The store is organized into three main slices:

## Store Slices

### 1. Auth Slice (`/store/auth`)

Manages authentication state including user login/logout.

**State:**

- `user`: Current authenticated user object (null if not logged in)
- `token`: JWT authentication token
- `loading`: Loading state for auth operations
- `error`: Error message from auth operations

**Actions:**

- `loginThunk({ email, password })`: Async thunk to login user
- `authActions.logout()`: Synchronous action to logout user

**Usage:**

```typescript
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk, authActions } from './store/auth';

const { user, token, loading, error } = useSelector(state => state.auth);
await dispatch(loginThunk({ email: 'user@example.com', password: '123' }));
dispatch(authActions.logout());
```

---

### 2. Data Slice (`/store/data`)

Manages application data like destinations and favorites.

**State:**

- `destinations`: Array of destination objects
- `favorites`: Array of favorite destination objects
- `loading`: Loading state for data operations

**Actions:**

- `fetchDestinationsThunk()`: Async thunk to fetch all destinations
- `fetchFavoritesThunk()`: Async thunk to fetch user favorites

**Usage:**

```typescript
import { fetchDestinationsThunk, fetchFavoritesThunk } from './store/data';

const { destinations, favorites, loading } = useSelector(state => state.data);
dispatch(fetchDestinationsThunk());
dispatch(fetchFavoritesThunk());
```

---

### 3. User Slice (`/store/user`)

Manages user profile information.

**State:**

- `name`: User's full name
- `phoneNumber`: User's phone number
- `email`: User's email address
- `verified`: Whether user is verified
- `IsMobileDealNotAvailed`: Mobile deal status (0 or 1)
- `loading`: Loading state for user operations
- `error`: Error message from user operations

**Actions:**

- `saveUser({ phoneNumber, name, email, verified, IsMobileDealNotAvailed })`: Async thunk to save user data
- `logOut({})`: Async thunk to reset user data

**Usage:**

```typescript
import { saveUser, logOut } from './store/user';

const user = useSelector(state => state.user);
await dispatch(
  saveUser({
    phoneNumber: '+123456789',
    name: 'John Doe',
    email: 'john@example.com',
    verified: true,
    IsMobileDealNotAvailed: 1,
  }),
);
dispatch(logOut({}));
```

---

## File Structure

Each slice follows the same pattern:

```
/store
  /auth
    actions.ts    - Async thunks
    reducer.ts    - Reducer functions
    slice.ts      - Slice definition with extraReducers
    index.ts      - Public exports
  /data
    actions.ts
    slice.ts
    index.ts
  /user
    actions.ts
    reducer.ts
    slice.ts
    index.ts
  redux-store.ts  - Store configuration
  provider.tsx    - Redux provider component
  examples.tsx    - Usage examples
```

---

## Integration Flow

### Login Flow:

1. User enters credentials
2. `loginThunk` dispatches with email/password
3. `mockAPI.login()` is called
4. On success: `auth.user` and `auth.token` are set
5. Token is now available for other API calls

### Data Fetching Flow:

1. After login, token is in `state.auth.token`
2. `fetchDestinationsThunk` automatically uses token from state
3. `mockAPI.getDestinations(token)` is called
4. Results populate `state.data.destinations`

### Complete Example:

```typescript
// Login first
await dispatch(loginThunk({ email: 'user@example.com', password: 'pass' }));

// Token is now available, fetch data
dispatch(fetchDestinationsThunk());
dispatch(fetchFavoritesThunk());

// Save user profile
await dispatch(
  saveUser({
    name: 'John',
    phoneNumber: '+123',
    verified: true,
  }),
);

// Logout
dispatch(authActions.logout());
```

---

## TypeScript Types

All slices export their types:

- `AuthSliceType` - Auth state shape
- `DataSliceType`, `DestinationType`, `FavoriteType` - Data state shapes
- `UserSliceType` - User state shape
- `StoreState` - Root state type
- `StoreDispatch` - Typed dispatch
- `AsyncThunkConfig` - Thunk configuration

---

## Key Features

✅ Full TypeScript support  
✅ Async thunk actions with loading/error states  
✅ Centralized state management  
✅ Token-based authentication flow  
✅ Modular slice architecture  
✅ Consistent pattern across all slices  
✅ Mock API integration ready

See `examples.tsx` for complete component examples!
