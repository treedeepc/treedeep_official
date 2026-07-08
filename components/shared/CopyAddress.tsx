'use client';

import { useState, useCallback } from 'react';
import { MapPin, Check } from 'lucide-react';

interface CopyAddressProps {
  address: string;
}

export function CopyAddress({ address }: CopyAddressProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(address).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [address]);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleCopy}
        className="flex items-start gap-2 text-left group"
        title="点击复制地址"
      >
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-slate-400 transition-colors" />
        <span className="text-sm text-slate-400 hover:text-white transition-colors">
          {address}
        </span>
      </button>

      {/* Tooltip */}
      <div
        className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-slate-700 text-xs text-white whitespace-nowrap shadow-lg transition-all duration-200 pointer-events-none ${
          copied
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-1'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <Check className="h-3 w-3 text-emerald-400" />
          地址已复制
        </span>
        {/* Arrow */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-slate-700" />
      </div>
    </div>
  );
}
