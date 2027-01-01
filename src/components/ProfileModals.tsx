import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { AVATAR_COLORS } from '../data/catalog';
import type { Translations } from '../data/i18n';
import type { Profile, UserAccount } from '../types';

interface ProfileSwitcherModalProps {
  open: boolean;
  profiles: Profile[];
  activeProfileId: string;
  t: Translations;
  onClose: () => void;
  onSelect: (id: string) => void;
  onCustomize: (id: string) => void;
  onAddProfile: (name: string) => void;
}

export function ProfileSwitcherModal({
  open,
  profiles,
  activeProfileId,
  t,
  onClose,
  onSelect,
  onCustomize,
  onAddProfile,
}: ProfileSwitcherModalProps) {
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!open) return;
    setAdding(false);
    setNewName('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newName.trim();
    if (!cleaned) return;
    onAddProfile(cleaned);
    setNewName('');
    setAdding(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="switcher-title"
    >
      <div className="w-full max-w-2xl text-center space-y-8 relative p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute top-0 right-0 p-2 rounded-full hover:bg-white/10 text-neutral-300 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="switcher-title" className="font-display text-4xl sm:text-5xl text-white tracking-wider">
          {t.whoIsWatching}
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {profiles.map((p) => {
            const active = p.id === activeProfileId;
            return (
              <div key={p.id} className="flex flex-col items-center gap-2">
                <div className="relative group">
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(p.id);
                      onClose();
                    }}
                    className={`w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex items-center justify-center text-4xl font-bold text-white border-2 transition cursor-pointer ${
                      active ? 'border-white scale-105' : 'border-transparent hover:border-white/60'
                    }`}
                    style={{ backgroundColor: p.color }}
                  >
                    {p.avatarImage ? (
                      <img src={p.avatarImage} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      p.name.charAt(0).toUpperCase()
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onCustomize(p.id)}
                    aria-label={`Customize ${p.name}`}
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#242424] border border-white/25 flex items-center justify-center text-white hover:bg-[#e50914] transition cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-sm font-medium text-neutral-200">{p.name}</span>
              </div>
            );
          })}

          {profiles.length < 5 && (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white/5 border-2 border-dashed border-white/25 group-hover:border-white/60 flex items-center justify-center text-neutral-300 transition">
                <Plus className="w-8 h-8" />
              </div>
              <span className="text-sm text-neutral-400 group-hover:text-white">{t.addProfile}</span>
            </button>
          )}
        </div>

        {adding && (
          <form onSubmit={handleAdd} className="flex items-center justify-center gap-2 max-w-xs mx-auto pt-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={t.profileName}
              autoFocus
              className="flex-1 rounded-lg bg-black/70 border border-white/25 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#e50914]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#e50914] text-white text-sm font-semibold cursor-pointer"
            >
              {t.saveChanges}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface CustomizeProfileModalProps {
  profile: Profile | null;
  t: Translations;
  onClose: () => void;
  onSave: (updated: { id: string; name: string; color: string; avatarImage?: string; isKids: boolean }) => void;
}

export function CustomizeProfileModal({ profile, t, onClose, onSave }: CustomizeProfileModalProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(AVATAR_COLORS[0]);
  const [avatarImage, setAvatarImage] = useState<string | undefined>(undefined);
  const [isKids, setIsKids] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profile) return;
    setName(profile.name);
    setColor(profile.color);
    setAvatarImage(profile.avatarImage);
    setIsKids(profile.isKids);
    setError('');
  }, [profile]);

  if (!profile) return null;

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setError('Profile name cannot be empty.');
      return;
    }
    onSave({ id: profile.id, name: cleaned, color, avatarImage, isKids });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#181818] border border-white/15 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 id="customize-title" className="text-lg font-bold text-white">
            {t.customizeProfile}
          </h2>
          <button type="button" onClick={onClose} aria-label={t.close} className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-xl overflow-hidden flex items-center justify-center text-3xl font-bold text-white shrink-0"
              style={{ backgroundColor: color }}
            >
              {avatarImage ? (
                <img src={avatarImage} alt={name || profile.name} className="w-full h-full object-cover" />
              ) : (
                (name || profile.name).charAt(0).toUpperCase()
              )}
            </div>
            <div className="space-y-2">
              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white cursor-pointer transition">
                <Upload className="w-3.5 h-3.5" />
                <span>{t.uploadPhoto}</span>
                <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
              </label>
              {avatarImage && (
                <button
                  type="button"
                  onClick={() => setAvatarImage(undefined)}
                  className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.removePhoto}</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-name-input" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
              {t.profileName}
            </label>
            <input
              id="profile-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className="w-full rounded-lg bg-black/70 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#e50914]"
            />
            {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
              {t.avatarColor}
            </span>
            <div className="flex flex-wrap gap-2.5">
              {AVATAR_COLORS.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Choose color ${swatch}`}
                  onClick={() => setColor(swatch)}
                  className={`w-8 h-8 rounded-full border-2 transition cursor-pointer ${
                    color === swatch ? 'border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-neutral-200 cursor-pointer">
            <input
              type="checkbox"
              checked={isKids}
              onChange={(e) => setIsKids(e.target.checked)}
              className="accent-[#e50914] w-4 h-4"
            />
            <span>{t.kidsProfile}</span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium text-white cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-sm font-bold text-white cursor-pointer"
            >
              {t.saveChanges}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface SignInModalProps {
  open: boolean;
  t: Translations;
  onClose: () => void;
  onSignIn: (user: UserAccount) => void;
}

export function SignInModal({ open, t, onClose, onSignIn }: SignInModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    onSignIn({
      signedIn: true,
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
    });
    setName('');
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#181818] border border-white/15 shadow-2xl p-6 space-y-5 relative">
        <button type="button" onClick={onClose} aria-label={t.close} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        <div>
          <div className="font-display text-3xl text-[#e50914] tracking-wider mb-1">FILMFLIX</div>
          <h2 id="signin-title" className="text-xl font-bold text-white">
            {t.signIn}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Personalize your account header locally on this device.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="signin-name" className="block text-xs text-neutral-300 font-medium">
              Name (optional)
            </label>
            <input
              id="signin-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rohan Verma"
              className="w-full rounded-lg bg-black/70 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#e50914]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="signin-email" className="block text-xs text-neutral-300 font-medium">
              Email Address
            </label>
            <input
              id="signin-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="you@example.com"
              className="w-full rounded-lg bg-black/70 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#e50914]"
            />
            {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-sm font-bold text-white cursor-pointer"
          >
            {t.signIn}
          </button>
        </form>
      </div>
    </div>
  );
}

interface HelpCenterModalProps {
  open: boolean;
  t: Translations;
  onClose: () => void;
  onOpenYouTube: () => void;
}

const FAQ_ITEMS = [
  {
    q: 'How do I play a YouTube video with the FILMFLIX intro?',
    a: 'Select YouTube from the top bar or hero banner, paste any standard YouTube, youtu.be, Shorts, or embed link, and choose Play with Intro.',
  },
  {
    q: 'Are profiles and My List saved?',
    a: 'Yes. Profiles, avatar customizations, language, likes, My List, and watch progress are saved automatically in your browser.',
  },
  {
    q: 'What keyboard shortcuts work in the player?',
    a: 'Press Space to play or pause, Left/Right arrows to skip 10 seconds, M to mute, and Esc to close the player or any dialog.',
  },
];

export function HelpCenterModal({ open, t, onClose, onOpenYouTube }: HelpCenterModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#181818] border border-white/15 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 id="help-title" className="text-lg font-bold text-white">
            {t.helpCenter}
          </h2>
          <button type="button" onClick={onClose} aria-label={t.close} className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="divide-y divide-white/10">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="py-3.5 first:pt-0">
                <h3 className="text-sm font-semibold text-white">{item.q}</h3>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenYouTube();
              }}
              className="px-4 py-2 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-xs font-bold text-white cursor-pointer"
            >
              {t.playYouTubeLink}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
