
import { UserRole, UserProfile } from '../types';

// In a real app, you would use createClient from '@supabase/supabase-js'
// but here we provide a structure that mimics it.

const MOCK_USER: UserProfile = {
  id: 'user-123',
  email: 'admin@degacog360.com',
  full_name: 'Dr. Johnathan Smith',
  role: UserRole.SUPER_ADMIN,
  avatar_url: 'https://picsum.photos/seed/doctor/200'
};

export const supabaseMock = {
  auth: {
    getUser: async () => ({ data: { user: MOCK_USER }, error: null }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async ({ email }: { email: string }) => {
      // Simulate login
      console.log('Logging in with email:', email);
      return { data: { user: MOCK_USER, session: {} }, error: null };
    }
  },
  from: (table: string) => ({
    select: () => ({
      eq: (col: string, val: string) => ({
        single: async () => ({ data: MOCK_USER, error: null })
      })
    })
  })
};
