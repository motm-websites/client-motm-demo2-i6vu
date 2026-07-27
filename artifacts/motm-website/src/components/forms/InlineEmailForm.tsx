import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle } from 'lucide-react';

export function InlineEmailForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="flex items-center gap-3 bg-[rgba(34,197,94,0.1)] text-green-400 p-4 rounded-xl border border-green-500/20">
        <CheckCircle className="w-5 h-5" />
        <span className="font-medium">We'll be in touch within 24 hours.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto sm:mx-0">
      <input
        type="email"
        placeholder="Enter your work email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="flex-1 bg-[rgba(0,0,0,0.5)] border border-[var(--border-subtle)] rounded-full px-5 py-3 outline-none focus:border-[var(--accent-cyan)] transition-colors text-white placeholder-[var(--text-muted)]"
      />
      <Button type="submit" disabled={loading} className="whitespace-nowrap w-full sm:w-auto">
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Get My Free Audit →'}
      </Button>
    </form>
  );
}
