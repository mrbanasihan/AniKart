import { createContext, useContext, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface Auth {
    isAuthenticated: boolean;
    userType: 'admin' | 'customer' | null
    login: (token: string, userType: 'admin' | 'customer') => void;
    logout: () => void;
}

const AuthContext = createContext<Auth | null>(null);

export const AuthProvider = ({ children } : { children: JSX.Element }) => {
    const [authState, setAuthState] = useState(() => {
        const token = localStorage.getItem('token');
        const userType = localStorage.getItem('userType') as 'admin' | 'customer' | null;
        return {
            isAuthenticated: !!token,
            userType: userType,
        };
    });

    const login = (token: string, userType: 'admin' | 'customer') => {
        localStorage.setItem('token', token);
        localStorage.setItem('userType', userType);
        setAuthState({isAuthenticated: true, userType: userType});
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userType'); 
        setAuthState({isAuthenticated: false, userType: null});
    };

    return (
        <AuthContext.Provider value={{ 
            isAuthenticated: authState.isAuthenticated,
            userType: authState.userType, 
            login, 
            logout 
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AdminProtected = () => {
    const { isAuthenticated, userType } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/signin" replace />;
    }

    if (userType !== 'admin') {
        return <Navigate to="/signin" replace />; 
    }

    return <Outlet/>;
}

export const CustomerProtected = () => {
    const { isAuthenticated, userType } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/signin" replace />;
    }

    if (userType !== 'customer') {
        return <Navigate to="/signin" replace />; 
    }

    return <Outlet/>;
}

export const PublicRoute = () => {
    const { isAuthenticated, userType } = useAuth();

    if (isAuthenticated) {
        const redirectPath = userType === 'admin' ? '/products' : '/shop';
        return <Navigate to={redirectPath} replace />;
    }

    return <Outlet />;
};