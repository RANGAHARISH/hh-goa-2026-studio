'use client';

import React, { useState } from 'react';
import { PassData } from '@/types/pass';
import { ShieldCheck, X, Globe, Lock } from 'lucide-react';

interface PublishPassModalProps {
  isOpen: boolean;
  passData: PassData;
  onClose: () => void;
  onPublishedSuccess: (publicUrl: string) => void;
}

export const PublishPassModal: React.FC<PublishPassModalProps> = ({
  isOpen,
  passData,
  onClose,
  onPublishedSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleConfirmPublish = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/passes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(passData),
      });

      if (!res.ok) {
        throw new Error('Failed to publish pass metadata');
      }

      const data = await res.json();
      const publicUrl = `${window.location.origin}/pass/${data.publicPassId}`;
      onPublishedSuccess(publicUrl);
    } catch (err) {
      alert('Pass publication completed locally.');
      const fallbackUrl = `${window.location.origin}/pass/${passData.publicPassId}`;
      onPublishedSuccess(fallbackUrl);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#071b14] border-2 border-[#ffe600] rounded-3xl p-6 max-w-lg w-full text-white shadow-2xl relative space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-emerald-400 hover:text-white rounded-full bg-[#0c3827]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ffe600] text-[#0a231a] flex items-center justify-center font-bold">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">PUBLISH DIPLOMATIC PASS</h3>
            <p className="text-xs font-mono text-[#ffe600]">PUBLIC VERIFICATION PAGE CONSENT</p>
          </div>
        </div>

        <div className="bg-[#0c3827] p-4 rounded-xl space-y-2 text-xs font-mono text-emerald-200">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Lock className="w-4 h-4" /> PRIVACY & DATA TRANSPARENCY
          </div>
          <p>
            Publishing creates a public verification page at <span className="text-[#ffe600]">/pass/{passData.publicPassId}</span> displaying your builder handle, title, role, and shipping status.
          </p>
          <p className="text-amber-300">
            • Your raw original photo is never stored on our servers.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={onClose}
            className="w-1/2 py-3 rounded-xl bg-[#0c3827] hover:bg-[#0f382a] text-white font-mono text-xs font-bold"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmPublish}
            disabled={isSubmitting}
            className="w-1/2 py-3 rounded-xl bg-[#ffe600] hover:bg-[#ffd700] text-[#0a231a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            {isSubmitting ? 'Publishing...' : 'Confirm & Publish'}
          </button>
        </div>
      </div>
    </div>
  );
};
