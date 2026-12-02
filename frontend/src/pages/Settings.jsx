import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { AUDIENCES, DURATIONS, LANGUAGES, TONES } from '../constants/options';
import { useAuth } from '../hooks/useAuth';
import { changePassword, updateSettings } from '../services/authService';

export default function Settings() {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState({
    name: user?.name || '',
    defaultLanguage: user?.settings?.defaultLanguage || 'English',
    defaultTone: user?.settings?.defaultTone || 'Friendly',
    defaultDuration: user?.settings?.defaultDuration || '30 seconds',
    defaultAudience: user?.settings?.defaultAudience || 'General Audience',
  });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const saveProfile = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const { data } = await updateSettings(profile);
      setUser(data.user);
      localStorage.setItem('instascript_user', JSON.stringify(data.user));
      setMessage('Settings saved.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (passwords.newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    setPasswordLoading(true);
    try {
      await changePassword(passwords);
      setPasswords({ currentPassword: '', newPassword: '' });
      setMessage('Password updated.');
    } catch (err) {
      setError(err.message);
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-extrabold">Settings</h1>
      {message ? <p className="rounded-xl bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">{message}</p> : null}
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}

      <Card title="Profile & defaults">
        <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
          <Input className="sm:col-span-2" label="Name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          <Select label="Default language" options={LANGUAGES} value={profile.defaultLanguage} onChange={(e) => setProfile({ ...profile, defaultLanguage: e.target.value })} />
          <Select label="Default tone" options={TONES} value={profile.defaultTone} onChange={(e) => setProfile({ ...profile, defaultTone: e.target.value })} />
          <Select label="Default duration" options={DURATIONS} value={profile.defaultDuration} onChange={(e) => setProfile({ ...profile, defaultDuration: e.target.value })} />
          <Select label="Default audience" options={AUDIENCES} value={profile.defaultAudience} onChange={(e) => setProfile({ ...profile, defaultAudience: e.target.value })} />
          <div className="sm:col-span-2">
            <Button type="submit" loading={loading}>Save settings</Button>
          </div>
        </form>
      </Card>

      <Card title="Change password">
        <form onSubmit={savePassword} className="grid gap-4">
          <Input label="Current password" type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} />
          <Input label="New password" type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} />
          <Button type="submit" loading={passwordLoading}>Update password</Button>
        </form>
      </Card>
    </div>
  );
}
