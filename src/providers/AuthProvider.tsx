import type { SavedLocation, UserProfile } from "@/types/app";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const AUTH_STORAGE_KEY = "@talabat/auth";

interface PersistedAuth {
  isAuthenticated: boolean;
  user: UserProfile;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  isHydrated: boolean;
  user: UserProfile;
  updateUser: (partial: Partial<UserProfile>) => void;
  setSavedLocation: (location: SavedLocation) => void;
  signIn: (profile?: Partial<UserProfile>) => void;
  signInAsGuest: () => void;
  signOut: () => void;
}

const EMPTY_USER: UserProfile = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  marketingOptIn: false,
  isGuest: true,
  location: null,
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserProfile>(EMPTY_USER);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(AUTH_STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) {
          return;
        }
        const parsed = JSON.parse(raw) as Partial<PersistedAuth>;
        if (typeof parsed.isAuthenticated === "boolean") {
          setIsAuthenticated(parsed.isAuthenticated);
        }
        if (parsed.user) {
          setUser({ ...EMPTY_USER, ...parsed.user });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) {
          setIsHydrated(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback((nextAuth: boolean, nextUser: UserProfile) => {
    const payload: PersistedAuth = {
      isAuthenticated: nextAuth,
      user: nextUser,
    };
    AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload)).catch(
      () => {},
    );
  }, []);

  const updateUser = useCallback(
    (partial: Partial<UserProfile>) => {
      setUser((prev) => {
        const next = { ...prev, ...partial };
        persist(isAuthenticated, next);
        return next;
      });
    },
    [isAuthenticated, persist],
  );

  const setSavedLocation = useCallback(
    (location: SavedLocation) => {
      updateUser({ location });
    },
    [updateUser],
  );

  const signIn = useCallback(
    (profile?: Partial<UserProfile>) => {
      setUser((prev) => {
        const next = { ...prev, ...profile, isGuest: false };
        persist(true, next);
        return next;
      });
      setIsAuthenticated(true);
    },
    [persist],
  );

  const signInAsGuest = useCallback(() => {
    setUser((prev) => {
      const next = { ...EMPTY_USER, location: prev.location, isGuest: true };
      persist(true, next);
      return next;
    });
    setIsAuthenticated(true);
  }, [persist]);

  const signOut = useCallback(() => {
    setIsAuthenticated(false);
    setUser(EMPTY_USER);
    AsyncStorage.removeItem(AUTH_STORAGE_KEY).catch(() => {});
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      isHydrated,
      user,
      updateUser,
      setSavedLocation,
      signIn,
      signInAsGuest,
      signOut,
    }),
    [
      isAuthenticated,
      isHydrated,
      user,
      updateUser,
      setSavedLocation,
      signIn,
      signInAsGuest,
      signOut,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
