import { supabase } from './supabase';

export const authService = {
    // Sign in with email and password
    async signIn(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;
        return data;
    },

    // Sign out
    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },

    // Get current session
    async getSession() {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        return session;
    },

    // Get current user
    async getCurrentUser() {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error) throw error;
        return user;
    },

    // Get user role and profile
    async getUserProfile(userId) {
        // Get user role from users table
        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('role')
            .eq('id', userId)
            .single();

        if (userError) throw userError;

        let profile = null;

        // Get profile based on role
        if (userData.role === 'employee') {
            const { data, error } = await supabase
                .from('employees')
                .select('*')
                .eq('user_id', userId)
                .single();

            if (error) throw error;
            profile = data;
        } else if (userData.role === 'partner') {
            const { data, error } = await supabase
                .from('partners')
                .select('*')
                .eq('user_id', userId)
                .single();

            if (error) throw error;
            profile = data;
        }

        return {
            role: userData.role,
            profile,
        };
    },

    // Register partner (self-registration)
    async registerPartner(partnerData) {
        // Create auth user
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email: partnerData.email,
            password: partnerData.password,
        });

        if (authError) throw authError;

        // Create user record
        const { error: userError } = await supabase
            .from('users')
            .insert({
                id: authData.user.id,
                email: partnerData.email,
                role: 'partner',
            });

        if (userError) throw userError;

        // Create partner record
        const { error: partnerError } = await supabase
            .from('partners')
            .insert({
                user_id: authData.user.id,
                company_name: partnerData.company_name,
                contact_name: partnerData.contact_name,
                email: partnerData.email,
                phone: partnerData.phone,
                website: partnerData.website,
                logo_url: partnerData.logo_url,
                status: 'pending',
            });

        if (partnerError) throw partnerError;

        return authData;
    },

    // Reset password
    async resetPassword(email) {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
    },

    // Listen to auth state changes
    onAuthStateChange(callback) {
        return supabase.auth.onAuthStateChange(callback);
    },
};
