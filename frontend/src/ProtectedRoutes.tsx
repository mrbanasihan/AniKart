import { createContext, useContext, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface Auth {
    isAuthenticated: boolean;
    userType: 'admin' | 'customer' | null;
    userId: string | null;
    email: string | null;
    login: (token: string, userType: 'admin' | 'customer', userId: string, email: string) => void;
    logout: () => void;
}

const AuthContext = createContext<Auth | null>(null);

export const AuthProvider = ({ children } : { children: JSX.Element }) => {
    const [authState, setAuthState] = useState(() => {
        const token = localStorage.getItem('token');
        const userType = localStorage.getItem('userType') as 'admin' | 'customer' | null;
        const userId = localStorage.getItem('userId');
        const email = localStorage.getItem('email');
        return {
            isAuthenticated: !!token,
            userType: userType,
            userId,
            email,
        };
    });

    const login = (token: string, userType: 'admin' | 'customer', userId: string, email: string) => {
        localStorage.setItem('token', token);
        localStorage.setItem('userType', userType);
        localStorage.setItem('userId', userId);
        localStorage.setItem('email', email);
        setAuthState({
            isAuthenticated: true, 
            userType: userType,
            userId,
            email,
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userType');
        localStorage.removeItem('userId'); 
        localStorage.removeItem('email');  
        setAuthState({
            isAuthenticated: false, 
            userType: null,
            userId: null,
            email: null,
        });
    };

    return (
        <AuthContext.Provider value={{ 
            isAuthenticated: authState.isAuthenticated,
            userType: authState.userType, 
            userId: authState.userId,
            email: authState.email,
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