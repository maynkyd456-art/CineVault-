import { useEffect, useState } from 'react';
import { Check, Copy, Download, MoreVertical, Share, X } from 'lucide-react';
import type { LanguageCode } from '../types';

interface InstallAppModalProps {
  open: boolean;
  isIOS: boolean;
  inIframe: boolean;
  language: LanguageCode;
  onClose: () => void;
}

export function InstallAppModal({
  open,
  isIOS,
  inIframe,
  language,
  onClose,
}: InstallAppModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isHi = language === 'hi';
  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopy = () => {
    if (navigator.clipboard?.writeText && appUrl) {
      navigator.clipboard.writeText(appUrl).catch(() => undefined);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#181818] border border-white/15 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="FILMFLIX"
              className="w-10 h-10 rounded-lg border border-white/10 shrink-0"
            />
            <div>
              <h2 id="install-modal-title" className="text-lg font-bold text-white leading-tight">
                {isHi ? 'FILMFLIX इंस्टॉल करें' : 'Install FILMFLIX'}
              </h2>
              <p className="text-xs text-neutral-400">
                {isHi ? 'अपने होम स्क्रीन पर सीधे ऐप की तरह जोड़ें' : 'Add directly to your home screen'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-full hover:bg-white/10 text-neutral-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm text-neutral-200">
          {isIOS ? (
            <ol className="space-y-3.5">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span className="leading-relaxed">
                  {isHi ? (
                    <>
                      Safari में नीचे <strong className="text-white">Share</strong> <Share className="inline w-4 h-4 mx-0.5 align-text-bottom" /> बटन पर टैप करें।
                    </>
                  ) : (
                    <>
                      Tap the <strong className="text-white">Share</strong> <Share className="inline w-4 h-4 mx-0.5 align-text-bottom" /> button in Safari.
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span className="leading-relaxed">
                  {isHi ? (
                    <>
                      नीचे स्क्रॉल करके <strong className="text-white">Add to Home Screen</strong> चुनें।
                    </>
                  ) : (
                    <>
                      Scroll down and tap <strong className="text-white">Add to Home Screen</strong>.
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span className="leading-relaxed">
                  {isHi ? (
                    <>
                      ऊपर दाएँ <strong className="text-white">Add</strong> पर टैप करें — ऐप इंस्टॉल हो जाएगा!
                    </>
                  ) : (
                    <>
                      Tap <strong className="text-white">Add</strong> in the top corner to install.
                    </>
                  )}
                </span>
              </li>
            </ol>
          ) : (
            <div className="space-y-4">
              {inIframe && (
                <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded-lg p-3 leading-relaxed">
                  {isHi
                    ? 'यह ऐप अभी प्रीव्यू फ़्रेम में खुला है। वन-क्लिक इंस्टॉल के लिए नीचे लिंक कॉपी करके Chrome/Edge के नए टैब में खोलें।'
                    : 'Direct browser install prompts are blocked inside preview frames. Copy the link below and open it in a full Chrome or Edge tab for one-click install.'}
                </p>
              )}
              <ol className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span className="leading-relaxed">
                    {isHi ? (
                      <>
                        ब्राउज़र के ऊपर दाएँ मेनू <MoreVertical className="inline w-4 h-4 mx-0.5 align-text-bottom" /> पर टैप करें।
                      </>
                    ) : (
                      <>
                        Open your browser menu <MoreVertical className="inline w-4 h-4 mx-0.5 align-text-bottom" /> or click the install icon in the address bar.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span className="leading-relaxed">
                    {isHi ? (
                      <>
                        <strong className="text-white">Install App</strong> या <strong className="text-white">Add to Home screen</strong> चुनें।
                      </>
                    ) : (
                      <>
                        Select <strong className="text-white">Install app</strong> or <strong className="text-white">Add to Home screen</strong>.
                      </>
                    )}
                  </span>
                </li>
              </ol>

              {appUrl && (
                <div className="flex items-center gap-2 bg-black/60 border border-white/15 rounded-lg p-2">
                  <span className="text-xs text-neutral-300 truncate flex-1 pl-1.5 select-all">
                    {appUrl}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? (isHi ? 'कॉपी हुआ' : 'Copied') : (isHi ? 'कॉपी करें' : 'Copy')}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-[#e50914] hover:bg-[#c90812] text-sm font-semibold text-white flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isHi ? 'समझ गया' : 'Got it'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
