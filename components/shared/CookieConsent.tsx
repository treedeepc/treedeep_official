'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Cookie, ChevronDown, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const CONSENT_KEY = 'cookie_consent';

interface CookieCategory {
  id: string;
  label: string;
  description: string;
  required: boolean;
  defaultChecked: boolean;
}

const cookieCategories: CookieCategory[] = [
  {
    id: 'necessary',
    label: '必要Cookie',
    description: '网站正常运行所必需，无法关闭。',
    required: true,
    defaultChecked: true,
  },
  {
    id: 'analytics',
    label: '分析Cookie',
    description: '帮助我们了解网站访问情况，优化用户体验。',
    required: false,
    defaultChecked: true,
  },
  {
    id: 'functional',
    label: '功能Cookie',
    description: '记住您的偏好设置（如语言、主题）。',
    required: false,
    defaultChecked: true,
  },
  {
    id: 'marketing',
    label: '营销Cookie',
    description: '用于个性化广告和推广内容。',
    required: false,
    defaultChecked: true,
  },
];

function getConsent(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.split('; ').find((c) => c.startsWith(`${CONSENT_KEY}=`));
  if (match) return match.split('=')[1];
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function setConsent(value: string) {
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${CONSENT_KEY}=${value}; expires=${expires}; path=/; SameSite=Lax`;
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // ignore
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [preferences, setPreferences] = useState<Record<string, boolean>>({});
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isDev || !getConsent()) {
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Initialize preferences when modal opens
  useEffect(() => {
    if (modalOpen) {
      const init: Record<string, boolean> = {};
      cookieCategories.forEach((cat) => {
        init[cat.id] = cat.required || cat.defaultChecked;
      });
      setPreferences(init);
    }
  }, [modalOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleAcceptAll = () => {
    setConsent('all');
    setVisible(false);
    setDropdownOpen(false);
  };

  const handleAcceptSelected = () => {
    setConsent(JSON.stringify(preferences));
    setVisible(false);
    setModalOpen(false);
  };

  const handleReject = () => {
    setConsent('necessary-only');
    setVisible(false);
  };

  const togglePreference = (id: string) => {
    const cat = cookieCategories.find((c) => c.id === id);
    if (cat?.required) return;
    setPreferences((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const closeBanner = () => {
    setVisible(false);
    setDropdownOpen(false);
    setModalOpen(false);
  };

  return (
    <>
      {/* Banner */}
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ease-out',
          visible && !modalOpen
            ? 'translate-y-0 opacity-100'
            : 'translate-y-full opacity-0 pointer-events-none',
        )}
      >
        <div className="bg-background/95 backdrop-blur-lg border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              {/* Icon + Text */}
              <div className="flex items-start gap-2.5 sm:gap-3 flex-1">
                <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Cookie className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  本站使用Cookie和类似技术来改善您的浏览体验、分析网站流量并提供个性化内容。
                  详见
                  <Link href="/privacy" className="text-primary underline underline-offset-2 hover:text-primary-dark ml-1">
                    隐私政策
                  </Link>
                  。
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleReject}
                  className="flex-1 sm:flex-none rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted hover:bg-surface transition-colors"
                >
                  拒绝
                </button>

                {/* Accept button with dropdown */}
                <div className="relative flex-1 sm:flex-none" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-lg bg-gradient-to-r from-primary to-primary-light px-5 sm:px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/25 transition-all hover:shadow-lg"
                  >
                    接受全部
                    <span className="h-4 w-px bg-white/30" />
                    <ChevronDown
                      className={cn('h-3.5 w-3.5 transition-transform', dropdownOpen && 'rotate-180')}
                      onClick={(e) => { e.stopPropagation(); setDropdownOpen(!dropdownOpen); }}
                    />
                  </button>

                  {/* Dropdown menu */}
                  {dropdownOpen && (
                    <div className="absolute bottom-full right-0 mb-2 w-40 rounded-lg border border-border bg-background shadow-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={handleAcceptAll}
                        className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-surface transition-colors"
                      >
                        接受全部
                      </button>
                      <button
                        type="button"
                        onClick={() => { setDropdownOpen(false); setModalOpen(true); }}
                        className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-surface transition-colors border-t border-border"
                      >
                        自定义偏好
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />

          {/* Modal */}
          <div className="relative w-full max-w-lg rounded-2xl bg-background border border-border shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Cookie className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Cookie偏好设置</h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-muted hover:bg-surface transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-4 max-h-[60vh] overflow-y-auto">
              <p className="text-sm text-muted">
                选择您希望允许的Cookie类别。必要Cookie始终启用以确保网站正常运行。
              </p>
              {cookieCategories.map((cat) => (
                <label
                  key={cat.id}
                  className={cn(
                    'flex items-start gap-3 rounded-xl border border-border p-4 cursor-pointer transition-all',
                    preferences[cat.id] ? 'bg-primary/5 border-primary/30' : 'bg-background',
                    cat.required && 'opacity-80',
                  )}
                >
                  <div className="pt-0.5">
                    <div
                      className={cn(
                        'h-5 w-5 rounded border-2 flex items-center justify-center transition-all',
                        preferences[cat.id]
                          ? 'bg-primary border-primary'
                          : 'border-border bg-background',
                        cat.required && 'cursor-not-allowed',
                      )}
                      onClick={(e) => { e.preventDefault(); togglePreference(cat.id); }}
                    >
                      {preferences[cat.id] && <Check className="h-3 w-3 text-white" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{cat.label}</span>
                      {cat.required && (
                        <span className="rounded-full bg-muted/20 px-2 py-0.5 text-[10px] font-medium text-muted">
                          必需
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted leading-relaxed">{cat.description}</p>
                  </div>
                </label>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border bg-surface">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted hover:bg-background transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleAcceptSelected}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
              >
                保存偏好
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
