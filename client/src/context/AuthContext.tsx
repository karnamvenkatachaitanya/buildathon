import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    type User
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import axios from 'axios';

interface AuthContextType {
    user: User | null;
    role: string | null;
    loading: boolean;
    loginWithEmail: (email: string, password: string) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    registerWithEmail: (email: string, password: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = 'http://localhost:5000/api';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [role, setRole] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Listen to Firebase auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                console.log('👤 User authenticated:', currentUser.email);
                // ALWAYS sync with backend to get the true role from MongoDB
                // This handles both:
                // 1. Officials logging in (via Google or Email) -> Gets 'admin'/'rdo'/etc
                // 2. Citizens logging in -> Gets 'citizen' (default from backend)
                await fetchRoleFromMongoDB(currentUser.email || '');
            } else {
                setRole(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const fetchRoleFromMongoDB = async (email: string) => {
        try {
            console.log('🔍 Fetching role for:', email);

            const response = await axios.post(`${API_URL}/auth/sync`, {
                email,
                name: email.split('@')[0]
            });

            console.log('✅ MongoDB response:', response.data);

            if (response.data && response.data.role) {
                console.log('✅ Role from MongoDB:', response.data.role);
                setRole(response.data.role);
            } else {
                console.log('⚠️ No role found, defaulting to citizen');
                setRole('citizen');
            }
        } catch (error: any) {
            console.error('❌ Error fetching role:', error);
            setRole('citizen');
        }
    };

    const loginWithEmail = async (email: string, password: string) => {
        try {
            // First try Firebase authentication
            await signInWithEmailAndPassword(auth, email, password);
        } catch (firebaseError: any) {
            console.log('⚠️ Firebase login failed:', firebaseError.code);
            
            // If Firebase fails, try System Login (for seeded officials)
            if (firebaseError.code === 'auth/invalid-credential' || 
                firebaseError.code === 'auth/user-not-found' || 
                firebaseError.code === 'auth/wrong-password') {
                console.log('🔄 Trying System Login (Database Bypass)...');
                try {
                    const response = await axios.post(`${API_URL}/auth/system-login`, {
                        email,
                        password
                    });

                    if (response.data.user && response.data.role) {
                        console.log('✅ System Login Successful:', response.data);
                        // Create a mock User object for state consistency
                        const mockUser = {
                            email: response.data.user.email,
                            displayName: response.data.user.displayName,
                            uid: response.data.user.uid,
                            // Add other required properties
                        } as User;
                        setUser(mockUser);
                        setRole(response.data.role);
                        return;
                    }
                } catch (systemError: any) {
                    console.error('❌ System Login also failed:', systemError.response?.data || systemError.message);
                    throw new Error(systemError.response?.data?.error || 'Invalid credentials');
                }
            }
            
            // Re-throw Firebase error if not handled above
            throw new Error(firebaseError.message || 'Authentication failed');
        }
    };

    const loginWithGoogle = async () => {
        await signInWithPopup(auth, googleProvider);
        // onAuthStateChanged will set role to 'citizen'
    };

    const registerWithEmail = async (email: string, password: string, _name: string) => {
        await createUserWithEmailAndPassword(auth, email, password);
        // onAuthStateChanged will handle role fetching
    };

    const logout = async () => {
        await signOut(auth);
    };

    return (
        <AuthContext.Provider value={{ user, role, loading, loginWithGoogle, loginWithEmail, registerWithEmail, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
};
