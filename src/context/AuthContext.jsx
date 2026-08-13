import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext();

// Peran yang boleh login mandiri lewat form. "siswa" (akun ortu/wali) dibuat
// otomatis oleh sistem lewat alur PPDB, bukan lewat form ini — lihat Fase 1.
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  // Pesan ditampilkan di halaman Login ketika sesi ditolak (mis. akun auth
  // ada tapi belum didaftarkan admin ke tabel `users`, atau akun dinonaktifkan).
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        handleUserSession(session.user);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await handleUserSession(session.user);
      } else {
        setCurrentUser(null);
        setUserProfile(null);
        setRole(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleUserSession = async (user) => {
    setAuthError("");
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("uid", user.id)
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        // PENTING: akun Supabase Auth valid TAPI belum ada baris profil di
        // tabel `users`. Ini TIDAK boleh diperlakukan sebagai master_admin.
        // Kemungkinan: (a) admin belum sempat mendaftarkan profilnya, atau
        // (b) orang mendaftar sendiri lewat celah lain. Tolak akses.
        await supabase.auth.signOut();
        setCurrentUser(null);
        setUserProfile(null);
        setRole(null);
        setAuthError(
          "Akun Anda terdaftar di sistem otentikasi tetapi belum diaktifkan oleh Master Admin/Tata Usaha. Hubungi sekolah untuk aktivasi akun."
        );
        setLoading(false);
        return;
      }

      if (data.aktif === false) {
        await supabase.auth.signOut();
        setCurrentUser(null);
        setUserProfile(null);
        setRole(null);
        setAuthError("Akun Anda telah dinonaktifkan. Hubungi Master Admin sekolah.");
        setLoading(false);
        return;
      }

      setCurrentUser(user);
      setUserProfile({ uid: user.id, ...data });
      setRole(data.role);
    } catch (err) {
      console.error("Error fetching user profile:", err);
      await supabase.auth.signOut();
      setCurrentUser(null);
      setUserProfile(null);
      setRole(null);
      setAuthError("Terjadi kesalahan saat memuat profil akun. Coba lagi atau hubungi admin.");
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    setAuthError("");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return { success: true, user: data.user };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error(e);
    }
    setCurrentUser(null);
    setUserProfile(null);
    setRole(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        role,
        loading,
        login,
        logout,
        authError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
