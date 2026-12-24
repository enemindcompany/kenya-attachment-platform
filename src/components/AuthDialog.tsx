import { useState, type FormEvent } from 'react';
import type { User } from '@supabase/supabase-js';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

type AccountType = 'student' | 'company' | 'institution' | 'lecturer' | 'educator';
type Mode = 'signup' | 'login' | 'reset';

async function finishProfile(user: User) {
  if (!supabase) return;
  const meta = user.user_metadata ?? {};
  const role = meta.account_type as AccountType | undefined;
  if (!role) return;
  await supabase.from('account_roles').upsert({ user_id: user.id, role }, { onConflict: 'user_id', ignoreDuplicates: true });
  if (role === 'student') {
    await supabase.from('student_profiles').upsert({
      user_id: user.id,
      registration_number: meta.registration_number || null,
      course_name: meta.course_name || null,
      county: meta.county || null,
    }, { onConflict: 'user_id', ignoreDuplicates: true });
  }
  if (role === 'company' && meta.company_name) {
    const { data: found } = await supabase.from('companies').select('id').eq('created_by', user.id).maybeSingle();
    if (!found) {
      const { data } = await supabase.from('companies').insert({
        name: meta.company_name, industry: meta.industry || null, email: user.email, created_by: user.id,
      }).select('id').single();
      if (data) await supabase.from('company_members').insert({ company_id: data.id, user_id: user.id, member_role: 'company_owner' });
    }
  }
  if (role === 'institution' && meta.institution_name) {
    const { data: found } = await supabase.from('institutions').select('id').eq('created_by', user.id).maybeSingle();
    if (!found) {
      const { data } = await supabase.from('institutions').insert({
        name: meta.institution_name, institution_type: meta.institution_type || 'university',
        county: meta.county || null, created_by: user.id,
      }).select('id').single();
      if (data) await supabase.from('institution_members').insert({ institution_id: data.id, user_id: user.id, member_role: 'institution_admin' });
    }
  }
  if (role === 'educator') {
    await supabase.from('educator_profiles').upsert({
      user_id: user.id, expertise: meta.expertise ? [meta.expertise] : [],
    }, { onConflict: 'user_id', ignoreDuplicates: true });
  }
}

export default function AuthDialog({ onClose, initialMode = 'signup' }: { onClose: () => void; initialMode?: 'signup' | 'login' }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [role, setRole] = useState<AccountType>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [course, setCourse] = useState('');
  const [regNo, setRegNo] = useState('');
  const [county, setCounty] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [industry, setIndustry] = useState('');
  const [expertise, setExpertise] = useState('');
  const [institutionType, setInstitutionType] = useState('university');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    if (!supabase) { setError('Supabase is not configured. Please contact support.'); setBusy(false); return; }
    try {
      if (mode === 'reset') {
        const { error: e } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + window.location.pathname,
        });
        if (e) throw e;
        setMessage('Password reset instructions have been sent to your email.');
      } else if (mode === 'login') {
        const { data, error: e } = await supabase.auth.signInWithPassword({ email, password });
        if (e) throw e;
        if (data.user) await finishProfile(data.user);
        setMessage('You are signed in successfully.');
      } else {
        const metadata: Record<string, string> = { full_name: name, account_type: role, county };
        if (role === 'student') { metadata.course_name = course; metadata.registration_number = regNo; }
        if (role === 'company') { metadata.company_name = organisation; metadata.industry = industry; }
        if (role === 'institution') { metadata.institution_name = organisation; metadata.institution_type = institutionType; }
        if (role === 'educator') metadata.expertise = expertise;
        const { data, error: e } = await supabase.auth.signUp({
          email, password, options: { data: metadata, emailRedirectTo: window.location.origin + window.location.pathname },
        });
        if (e) throw e;
        if (data.session && data.user) {
          await finishProfile(data.user);
          setMessage('Your account has been created and you are signed in.');
        } else {
          setMessage('Account created. Check your email to verify your address, then return here to log in.');
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally { setBusy(false); }
  }

  return <div className="auth-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="auth-close" type="button" onClick={onClose} aria-label="Close">×</button>
      <span className="section-kicker">KENYA ATTACHMENT PLATFORM</span>
      <h2 id="auth-title">{mode === 'signup' ? 'Create your account' : mode === 'login' ? 'Welcome back' : 'Reset your password'}</h2>
      <p className="auth-intro">{mode === 'signup' ? 'Choose your account type to get started.' : mode === 'login' ? 'Sign in to continue your attachment journey.' : 'We will email you a secure password reset link.'}</p>
      <div className="auth-tabs">
        <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(''); setMessage(''); }}>Create account</button>
        <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); setMessage(''); }}>Log in</button>
      </div>
      <form className="auth-form" onSubmit={submit}>
        {mode === 'signup' && <>
          <label>Account type<select value={role} onChange={e => setRole(e.target.value as AccountType)}>
            <option value="student">Student</option><option value="company">Company / Employer</option>
            <option value="institution">University / College</option><option value="lecturer">Lecturer / Supervisor</option>
            <option value="educator">Skills Educator</option>
          </select></label>
          <label>Full name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" autoComplete="name" /></label>
          {role === 'student' && <>
            <label>Course / programme<input required value={course} onChange={e => setCourse(e.target.value)} placeholder="e.g. Electrical Engineering" /></label>
            <label>Registration number<input value={regNo} onChange={e => setRegNo(e.target.value)} placeholder="University registration number" /></label>
          </>}
          {(role === 'company' || role === 'institution') && <>
            <label>{role === 'company' ? 'Company name' : 'Institution name'}<input required value={organisation} onChange={e => setOrganisation(e.target.value)} placeholder="Organisation name" /></label>
            {role === 'company' && <label>Industry<input value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g. Manufacturing, ICT, Energy" /></label>}
            {role === 'institution' && <label>Institution type<select value={institutionType} onChange={e => setInstitutionType(e.target.value)}><option value="university">University</option><option value="college">College</option><option value="tvET">TVET</option><option value="other">Other</option></select></label>}
          </>}
          {role === 'educator' && <label>Area of expertise<input required value={expertise} onChange={e => setExpertise(e.target.value)} placeholder="e.g. CAD, programming, electronics" /></label>}
          <label>County<input value={county} onChange={e => setCounty(e.target.value)} placeholder="County in Kenya" /></label>
        </>}
        <label>Email address<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" /></label>
        {mode !== 'reset' && <label>Password<input type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>}
        {mode === 'login' && <button type="button" className="auth-forgot" onClick={() => { setMode('reset'); setError(''); setMessage(''); }}>Forgot password?</button>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        {message && <p className="auth-success" role="status">{message}</p>}
        <button className="button auth-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'login' ? 'Log in' : 'Send reset link'} <ArrowRight size={16} /></button>
      </form>
      <p className="auth-footnote">Administrator access is assigned separately and cannot be selected during public registration.</p>
    </section>
  </div>;
}
