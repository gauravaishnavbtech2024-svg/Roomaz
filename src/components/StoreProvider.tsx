"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface StoreUser {
  id: string;
  email: string;
  fullName: string;
}

interface StoreContextValue {
  user: StoreUser | null;
  loadingAuth: boolean;
  cartCount: number;
  refreshCounts: () => Promise<void>;
  signOut: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue>({
  user: null,
  loadingAuth: true,
  cartCount: 0,
  refreshCounts: async () => {},
  signOut: async () => {},
});

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<StoreUser | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  const refreshCounts = useCallback(async () => {
    try {
      const cartRes = await fetch("/api/cart", { cache: "no-store" });
      if (cartRes.ok) {
        const cartData = await cartRes.json();
        const total = (cartData.items ?? []).reduce(
          (acc: number, item: { quantity: number }) => acc + item.quantity,
          0
        );
        setCartCount(total);
      } else {
        setCartCount(0);
      }
    } catch {
      // Ignore transient fetch errors
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoadingAuth(false);
      return;
    }

    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email ?? "",
          fullName:
            data.user.user_metadata?.full_name ??
            data.user.user_metadata?.name ??
            "",
        });
        refreshCounts();
      } else {
        setUser(null);
        setCartCount(0);
      }
      setLoadingAuth(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          fullName:
            session.user.user_metadata?.full_name ??
            session.user.user_metadata?.name ??
            "",
        });
        refreshCounts();
      } else {
        setUser(null);
        setCartCount(0);
      }
      setLoadingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, [refreshCounts]);

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setCartCount(0);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        user,
        loadingAuth,
        cartCount,
        refreshCounts,
        signOut,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
