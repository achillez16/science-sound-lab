import React from 'react';
import { Download, Share, PlusSquare, X, Tablet } from 'lucide-react';

interface PWAInstallModalProps {
  open: boolean;
  onClose: () => void;
  isInstallable: boolean;
  onInstallNative: () => Promise<boolean>;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  open,
  onClose,
  isInstallable,
  onInstallNative,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ipad-install-title"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E7E5DF] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Tablet className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="ipad-install-title"
                className="font-display text-xl font-bold text-stone-900"
              >
                Save as iPad App
              </h2>
              <p className="text-sm text-stone-500">
                Full-screen classroom mode with offline sound physics
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close install instructions"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-stone-500 hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isInstallable ? (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-stone-700 leading-relaxed">
              Install <strong>Join the Band!</strong> directly to your device
              home screen so students can tap instruments with zero browser
              toolbars.
            </p>
            <button
              type="button"
              onClick={async () => {
                const accepted = await onInstallNative();
                if (accepted) onClose();
              }}
              className="w-full min-h-[48px] rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Install App Now</span>
            </button>
          </div>
        ) : (
          <ol className="mt-5 space-y-3.5 text-sm text-stone-700">
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <span className="pt-0.5 leading-relaxed">
                Open this page in <strong>Safari</strong> on your iPad or
                iPhone.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <span className="pt-0.5 leading-relaxed">
                Tap the{' '}
                <strong className="inline-flex items-center gap-1 text-stone-900">
                  <Share className="w-4 h-4 inline" /> Share
                </strong>{' '}
                button at the top of Safari.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <span className="pt-0.5 leading-relaxed">
                Scroll down and tap{' '}
                <strong className="inline-flex items-center gap-1 text-stone-900">
                  <PlusSquare className="w-4 h-4 inline" /> Add to Home Screen
                </strong>
                , then tap <strong>Add</strong>.
              </span>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full min-h-[44px] rounded-2xl bg-[#F1EFEA] hover:bg-[#E7E5DF] text-stone-900 font-semibold text-sm cursor-pointer transition-colors"
        >
          Got It
        </button>
      </div>
    </div>
  );
};
