import React, { useState } from 'react';
import { isSharedGalleryAdmin, supabase } from '../lib/supabase';

export default function SharedGalleryAccess({ isAdmin }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const signIn = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setPending(true);
    setError('');
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: fields.get('email').trim(),
        password: fields.get('password'),
      });
      if (signInError) throw signInError;
      if (!isSharedGalleryAdmin(data.user)) {
        await supabase.auth.signOut({ scope: 'local' });
        setError('This account does not manage the shared gallery.');
      }
    } catch {
      setError('Could not sign in to the shared gallery. Check your account and connection.');
    } finally {
      form.reset();
      setPending(false);
    }
  };

  if (!supabase) return null;
  if (isAdmin) return <p className="mt-3 !text-sm text-[#475569]">Signed in to the shared gallery.</p>;

  return (
    <details className="mt-3 rounded-lg border border-[#e2e8f0] bg-white p-4">
      <summary className="cursor-pointer text-sm font-medium text-[#475569]">Shared gallery sign-in</summary>
      <p className="my-3 !text-sm text-[#475569]">Sign in with your gallery admin account to remove shared items for all visitors.</p>
      <form onSubmit={signIn} className="space-y-3">
        <label className="block">
          Email
          <input name="email" type="email" autoComplete="username" required disabled={pending} className="mt-1 block w-full rounded-lg border border-[#cbd5e1] px-3 py-2" />
        </label>
        <label className="block">
          Password
          <input name="password" type="password" autoComplete="current-password" required disabled={pending} className="mt-1 block w-full rounded-lg border border-[#cbd5e1] px-3 py-2" />
        </label>
        {error && <p role="alert" className="!text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={pending} className="page-button page-button--outline">{pending ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </details>
  );
}
