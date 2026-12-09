import { useState, useEffect, type ReactNode } from 'react';
import {
  Mail,
  ExternalLink,
  CheckCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Plus,
  Mic,
  Video,
  Phone,
  Camera,
  Archive,
  Trash2,
  MoreVertical,
  MoreHorizontal,
  Reply,
  Forward,
  Star,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  ThumbsUp,
  Share2,
  Globe,
  Home,
  Search,
} from 'lucide-react';

type ChannelKey = 'whatsapp' | 'sms' | 'email' | 'instagram' | 'facebook';

const CHANNEL_ORDER: ChannelKey[] = ['whatsapp', 'sms', 'email', 'instagram', 'facebook'];

export function GoogleGLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

/**
 * Compact personalized customer image card used inside WhatsApp & Gmail previews.
 */
export function PersonalizedReviewGraphic({
  customerName = 'Sarah',
  businessName = 'Maple Home Services',
  compact = false,
}: {
  customerName?: string;
  businessName?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white ${
        compact ? 'p-3' : 'p-4'
      } border border-white/15 shadow-xs text-left`}
    >
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-brand-400/25 blur-xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between gap-2 mb-1.5">
        <span className="inline-flex items-center gap-1 text-[8.5px] font-bold uppercase tracking-wider text-sky-200 truncate">
          <Sparkles className="w-2.5 h-2.5 text-sky-300 shrink-0" />
          {businessName}
        </span>
        <span className="inline-flex items-center gap-1 bg-white text-slate-900 rounded-full px-1.5 py-0.5 text-[8px] font-bold shrink-0">
          <GoogleGLogo className="w-2.5 h-2.5" />
          Google
        </span>
      </div>

      <div className="relative z-10">
        <div
          className={`${
            compact ? 'text-[15px]' : 'text-lg'
          } font-extrabold font-display tracking-tight leading-tight text-white mb-0.5`}
        >
          Thank you, {customerName}!
        </div>
        <p className="text-[9.5px] text-slate-200 leading-snug">
          If you loved working with us, would you mind leaving us a quick review?
        </p>
      </div>

      <div className="relative z-10 mt-2 pt-1.5 border-t border-white/15 flex items-center justify-between">
        <span className="text-[#FBBC04] text-xs leading-none tracking-wider">★★★★★</span>
        <span className="text-[8.5px] font-semibold text-sky-200">Tap to review on Google</span>
      </div>
    </div>
  );
}

/**
 * Exact live-site metallic stainless-steel iPhone frame (300x580) with dynamic native iOS status bar.
 */
function SharedIPhoneFrame({
  children,
  statusBarBg,
  statusBarDark = false,
}: {
  children: ReactNode;
  statusBarBg: string;
  statusBarDark?: boolean;
}) {
  return (
    <div className="w-full transform transition-all duration-500 hover:-translate-y-2 flex justify-center select-none">
      <div className="relative w-[300px] h-[580px]">
        {/* Exact side hardware buttons matching live site */}
        <div className="absolute -left-[3px] top-[90px] w-[3px] h-[24px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-l-sm" />
        <div className="absolute -left-[3px] top-[132px] w-[3px] h-[44px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-l-sm" />
        <div className="absolute -left-[3px] top-[188px] w-[3px] h-[44px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-l-sm" />
        <div className="absolute -right-[3px] top-[150px] w-[3px] h-[62px] bg-gradient-to-b from-slate-300 via-slate-500 to-slate-400 rounded-r-sm" />

        {/* Metallic silver stainless-steel outer rim */}
        <div className="w-full h-full rounded-[3.1rem] p-[3.5px] bg-gradient-to-b from-[#d8dde4] via-[#f1f5f9] to-[#94a3b8] shadow-[0_25px_50px_-12px_rgba(15,23,42,0.28)] ring-1 ring-slate-400/70">
          {/* Inner gloss black bezel */}
          <div className="w-full h-full bg-[#0b0d11] rounded-[2.9rem] p-[10px] relative overflow-hidden">
            {/* Screen Viewport */}
            <div
              className="w-full h-full bg-white rounded-[2.35rem] overflow-hidden flex flex-col font-sans relative isolate"
              style={{
                maskImage: 'radial-gradient(white, black)',
                WebkitMaskImage: '-webkit-radial-gradient(white, black)',
              }}
            >
              {/* Classic top iPhone notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[124px] h-[25px] bg-[#0b0d11] rounded-b-[16px] z-50 pointer-events-none flex items-center justify-center gap-3">
                <div className="w-10 h-[3.5px] rounded-full bg-slate-700/80" />
                <div className="w-[7px] h-[7px] rounded-full bg-slate-700/90" />
              </div>

              {/* Dynamic Native iOS 9:41 Status Bar */}
              <div
                className={`px-5 pt-[7px] pb-[6px] flex items-center justify-between text-[10.5px] font-bold shrink-0 relative z-20 ${statusBarBg} ${
                  statusBarDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                <span className="tracking-tight leading-none pl-0.5">9:41</span>
                <div className="flex items-center gap-1 pr-0.5">
                  <svg className="w-[12px] h-[8px]" viewBox="0 0 14 10" fill="currentColor" aria-hidden="true">
                    <rect x="0" y="6.5" width="2.2" height="3.5" rx="0.6" />
                    <rect x="3.5" y="4.5" width="2.2" height="5.5" rx="0.6" />
                    <rect x="7" y="2.2" width="2.2" height="7.8" rx="0.6" />
                    <rect x="10.5" y="0" width="2.2" height="10" rx="0.6" />
                  </svg>
                  <div className="flex items-center">
                    <div
                      className={`w-[16px] h-[8px] rounded-[2px] border p-[1px] flex items-center ${
                        statusBarDark ? 'border-white/80' : 'border-slate-900/75'
                      }`}
                    >
                      <div
                        className={`w-full h-full rounded-[0.8px] ${
                          statusBarDark ? 'bg-white' : 'bg-slate-900'
                        }`}
                      />
                    </div>
                    <div
                      className={`w-[1.5px] h-[3.5px] rounded-r-[1px] ml-[0.5px] ${
                        statusBarDark ? 'bg-white/80' : 'bg-slate-900/75'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 1. Authentic WhatsApp Business UI (#075E54 Green Header + #ECE5DD Wallpaper)
 */
function WhatsAppScreen({ customerName }: { customerName: string }) {
  return (
    <div className="flex-1 flex flex-col bg-[#ECE5DD]">
      <div className="bg-[#075E54] text-white px-3 py-2 flex items-center gap-2 shrink-0">
        <ChevronLeft className="w-5 h-5 shrink-0 -ml-1" />
        <div className="w-8 h-8 rounded-full bg-[#25D366] text-white font-black text-[11px] flex items-center justify-center shrink-0">
          MH
        </div>
        <div className="text-left min-w-0 flex-1">
          <div className="text-[12px] font-bold truncate leading-tight">Maple Home Services</div>
          <div className="text-[9.5px] text-emerald-200 leading-tight">WhatsApp Business</div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0 pr-0.5">
          <Video className="w-4 h-4 opacity-95" />
          <Phone className="w-3.5 h-3.5 opacity-95" />
        </div>
      </div>

      <div className="flex-1 px-3 pt-2.5 pb-2.5 flex flex-col justify-between bg-[#ECE5DD]">
        <div>
          <div className="mx-auto w-fit bg-[#E1F3FB] text-slate-600 text-[9px] font-semibold px-2.5 py-0.5 rounded-md mb-2 shadow-2xs">
            TODAY
          </div>

          <div className="bg-white rounded-xl rounded-tl-xs p-2 shadow-xs space-y-2 text-left">
            <PersonalizedReviewGraphic customerName={customerName} compact />
            <div className="px-1">
              <p className="text-[11px] text-slate-800 leading-snug">
                Hi {customerName}! This is Mark, if you loved working with Maple Home Services, would you mind leaving us a review? We really appreciate it! Here&apos;s the link:
              </p>
              <div className="mt-1 text-[11px] font-semibold text-[#027EB5] underline underline-offset-2 break-all">
                g.page/r/maple-home/review
              </div>
              <div className="mt-1 flex items-center justify-end gap-1 text-[9px] text-slate-400">
                <span>2:14 PM</span>
                <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 pt-1">
          <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[11px] text-slate-400 flex items-center justify-between shadow-2xs">
            <span>Message</span>
            <Camera className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="w-7 h-7 rounded-full bg-[#075E54] text-white flex items-center justify-center shrink-0">
            <Mic className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. Authentic iPhone Messages (SMS) UI
 */
function SmsScreen({ customerName }: { customerName: string }) {
  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="bg-[#F6F6F6] border-b border-slate-200 px-3 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center text-[#007AFF] text-[12px] font-medium">
          <ChevronLeft className="w-5 h-5 -ml-1" />
          <span className="bg-[#007AFF] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
            3
          </span>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-full bg-slate-400 text-white font-bold text-xs flex items-center justify-center mb-0.5">
            MH
          </div>
          <div className="flex items-center gap-0.5 text-[11px] font-semibold text-slate-900">
            <span>Maple Home Services</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
          </div>
        </div>

        <div className="w-9 flex justify-end">
          <Video className="w-4 h-4 text-[#007AFF]" />
        </div>
      </div>

      <div className="flex-1 px-3.5 pt-3 pb-2.5 flex flex-col justify-between bg-white">
        <div className="space-y-2.5 text-left">
          <div className="text-center text-[9.5px] font-semibold text-slate-400">
            Text Message
            <span className="block font-normal text-[9px]">Today 2:14 PM</span>
          </div>

          <div className="bg-[#E9E9EB] rounded-[18px] rounded-bl-[5px] px-3.5 py-2.5 max-w-[92%]">
            <p className="text-[12px] text-slate-900 leading-[1.38] font-normal">
              Hi {customerName}! This is Mark, if you loved working with Maple Home Services, would you mind leaving us a review? We really appreciate it! Here&apos;s the link:
            </p>
            <div className="mt-1.5 text-[11.5px] font-medium text-[#007AFF] underline underline-offset-2 break-all">
              g.page/r/maple-home/review
            </div>
          </div>

          <div className="bg-[#F2F2F7] border border-slate-200/80 rounded-2xl overflow-hidden max-w-[92%]">
            <div className="px-3 py-2.5 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-2xs">
                <GoogleGLogo className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11.5px] font-bold text-slate-900 truncate">
                  Leave a Google Review
                </div>
                <div className="text-[9.5px] text-slate-500 truncate">g.page</div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <div className="w-7 h-7 rounded-full bg-[#E9E9EB] flex items-center justify-center text-slate-600 shrink-0">
            <Plus className="w-4 h-4" />
          </div>
          <div className="flex-1 border border-slate-300 rounded-full px-3 py-1.5 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Text Message</span>
            <Mic className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Authentic Gmail App UI
 */
function EmailScreen({ customerName }: { customerName: string }) {
  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="bg-white px-3 py-2 border-b border-slate-100 flex items-center justify-between shrink-0 text-slate-600">
        <ChevronLeft className="w-5 h-5 -ml-1" />
        <div className="flex items-center gap-3.5">
          <Archive className="w-3.5 h-3.5" />
          <Trash2 className="w-3.5 h-3.5" />
          <Mail className="w-3.5 h-3.5" />
          <MoreVertical className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="flex-1 px-3.5 pt-2.5 pb-2.5 flex flex-col justify-between text-left bg-white">
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[13px] font-bold text-slate-900 leading-snug">
                Thank you for choosing us, {customerName}!
              </div>
              <span className="inline-block mt-1 bg-slate-100 text-slate-600 text-[9px] font-semibold px-1.5 py-0.5 rounded">
                Inbox
              </span>
            </div>
            <Star className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          </div>

          <div className="flex items-center justify-between gap-2 py-1.5 border-y border-slate-100">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#EA4335] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                M
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-900 truncate">
                    Maple Home Services
                  </span>
                  <span className="text-[9px] text-slate-400 shrink-0">2:14 PM</span>
                </div>
                <div className="text-[9.5px] text-slate-500">to me ⌄</div>
              </div>
            </div>
            <Reply className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </div>

          <PersonalizedReviewGraphic customerName={customerName} compact />

          <p className="text-[11px] text-slate-600 leading-relaxed">
            Hi {customerName}! This is Mark, if you loved working with Maple Home Services, would you mind leaving us a review? We really appreciate it!
          </p>

          <div className="w-full bg-[#1A73E8] text-white font-bold text-[11px] py-2 px-3 rounded-full flex items-center justify-center gap-1.5">
            <GoogleGLogo className="w-3.5 h-3.5 bg-white rounded-full p-0.5" />
            <span>Leave a Google Review</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="border border-slate-300 rounded-full py-1.5 text-[10px] font-semibold text-slate-600 flex items-center justify-center gap-1">
            <Reply className="w-3 h-3" />
            <span>Reply</span>
          </div>
          <div className="border border-slate-300 rounded-full py-1.5 text-[10px] font-semibold text-slate-600 flex items-center justify-center gap-1">
            <Forward className="w-3 h-3" />
            <span>Forward</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Authentic Instagram Auto-Post UI
 */
function InstagramScreen() {
  return (
    <div className="flex-1 flex flex-col bg-white text-left">
      <div className="bg-white px-3.5 py-2 border-b border-slate-100 flex items-center justify-between shrink-0">
        <span className="font-serif italic font-black text-[16px] tracking-tight text-slate-900 leading-none">
          Instagram
        </span>
        <div className="flex items-center gap-3 text-slate-900">
          <Heart className="w-4 h-4" />
          <Send className="w-4 h-4" />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Rainbow Ring Profile Row */}
          <div className="px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]">
                <div className="w-6 h-6 rounded-full bg-slate-900 text-white text-[9px] font-black flex items-center justify-center border-2 border-white">
                  MH
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-900 leading-tight">
                  maple_home_services
                </div>
                <div className="text-[8.5px] text-slate-500 leading-none">Auto-posted review</div>
              </div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-slate-600" />
          </div>

          {/* Square Branded 5-Star Review Post */}
          <div className="bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white px-5 py-9 text-center">
            <div className="inline-flex items-center gap-1.5 bg-white text-slate-900 rounded-full px-2.5 py-0.5 text-[9px] font-bold mb-3">
              <GoogleGLogo className="w-3 h-3" />
              5-Star Google Review
            </div>
            <div className="text-[#FBBC04] text-base tracking-widest leading-none mb-2.5">
              ★★★★★
            </div>
            <div className="text-[14px] font-extrabold font-display leading-snug mb-2">
              &ldquo;Fast, clean work and super easy to book. Easily the best local team in town!&rdquo;
            </div>
            <div className="text-[10px] text-sky-200 font-semibold">Sarah M., Local Homeowner</div>
          </div>

          {/* Authentic Instagram Action Row */}
          <div className="px-3 pt-2.5 flex items-center justify-between text-slate-900">
            <div className="flex items-center gap-3.5">
              <Heart className="w-5 h-5 text-[#ED4956] fill-[#ED4956]" />
              <MessageCircle className="w-5 h-5" />
              <Send className="w-5 h-5" />
            </div>
            <Bookmark className="w-5 h-5" />
          </div>

          <div className="px-3 pt-1.5 text-[10.5px] text-slate-800 leading-snug">
            <span className="font-bold">maple_home_services</span> Thank you Sarah for the 5-star review!
          </div>
        </div>

        {/* Authentic Instagram Bottom Tab Bar */}
        <div className="border-t border-slate-100 px-5 py-2 flex items-center justify-between text-slate-800">
          <Home className="w-4 h-4" />
          <Search className="w-4 h-4 text-slate-400" />
          <Plus className="w-4 h-4 text-slate-400" />
          <div className="w-4 h-4 rounded-full bg-slate-900" />
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Authentic Facebook Page Auto-Post UI (#1877F2 Blue Header)
 */
function FacebookScreen() {
  return (
    <div className="flex-1 flex flex-col bg-[#F0F2F5] text-left">
      <div className="bg-[#1877F2] text-white px-3.5 py-2 flex items-center justify-between shrink-0">
        <span className="font-extrabold text-[16px] tracking-tight leading-none">facebook</span>
        <Search className="w-4 h-4 opacity-95" />
      </div>

      <div className="flex-1 pt-2 flex flex-col justify-between">
        <div className="bg-white shadow-2xs">
          <div className="px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#1877F2] text-white text-[10px] font-black flex items-center justify-center shrink-0">
                MH
              </div>
              <div>
                <div className="text-[11.5px] font-bold text-slate-900 leading-tight">
                  Maple Home Services
                </div>
                <div className="flex items-center gap-1 text-[9px] text-slate-500">
                  <span>Just now</span>
                  <Globe className="w-2.5 h-2.5" />
                </div>
              </div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-slate-500" />
          </div>

          <p className="px-3 pb-2.5 text-[11px] text-slate-800 leading-snug">
            Thank you Sarah for the amazing 5-star Google review! We love serving our local community.
          </p>

          <div className="bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white px-5 py-8 text-center">
            <div className="text-[#FBBC04] text-base tracking-widest leading-none mb-2">
              ★★★★★
            </div>
            <div className="text-[13.5px] font-extrabold font-display leading-snug mb-2">
              &ldquo;Fast, clean work and super easy to book. Easily the best local team in town!&rdquo;
            </div>
            <div className="text-[10px] text-sky-200 font-semibold">Sarah M., Google Review</div>
          </div>

          <div className="px-3 py-2 border-t border-slate-100 grid grid-cols-3 text-[10.5px] font-bold text-slate-600">
            <span className="flex items-center justify-center gap-1 text-[#1877F2]">
              <ThumbsUp className="w-3.5 h-3.5" />
              Like
            </span>
            <span className="flex items-center justify-center gap-1">
              <MessageCircle className="w-3.5 h-3.5" />
              Comment
            </span>
            <span className="flex items-center justify-center gap-1">
              <Share2 className="w-3.5 h-3.5" />
              Share
            </span>
          </div>
        </div>

        <div className="px-3 py-2 text-center text-[10px] font-bold text-[#1877F2] bg-white border-t border-slate-200">
          Auto-Published to Your Facebook Page
        </div>
      </div>
    </div>
  );
}

export function ReputationChannelShowcase({
  defaultChannel = 'whatsapp',
}: {
  defaultChannel?: ChannelKey;
}) {
  const [channel, setChannel] = useState<ChannelKey>(defaultChannel);
  const [userInteracted, setUserInteracted] = useState(false);
  const customerName = 'Sarah';

  useEffect(() => {
    if (userInteracted) return;
    const timer = window.setInterval(() => {
      setChannel((prev) => {
        const nextIdx = (CHANNEL_ORDER.indexOf(prev) + 1) % CHANNEL_ORDER.length;
        return CHANNEL_ORDER[nextIdx];
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [userInteracted]);

  const handleSelect = (next: ChannelKey) => {
    setUserInteracted(true);
    setChannel(next);
  };

  const statusConfig: Record<ChannelKey, { bg: string; dark: boolean }> = {
    whatsapp: { bg: 'bg-[#075E54]', dark: true },
    sms: { bg: 'bg-[#F6F6F6]', dark: false },
    email: { bg: 'bg-white', dark: false },
    instagram: { bg: 'bg-white', dark: false },
    facebook: { bg: 'bg-[#1877F2]', dark: true },
  };

  const innerTabs: Array<{ key: ChannelKey; label: string; activeClass: string }> = [
    { key: 'whatsapp', label: 'WA', activeClass: 'bg-[#25D366] text-white' },
    { key: 'sms', label: 'SMS', activeClass: 'bg-[#34C759] text-white' },
    { key: 'email', label: 'Gmail', activeClass: 'bg-[#EA4335] text-white' },
    {
      key: 'instagram',
      label: 'IG',
      activeClass: 'bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    },
    { key: 'facebook', label: 'FB', activeClass: 'bg-[#1877F2] text-white' },
  ];

  const currentStatus = statusConfig[channel];

  return (
    <div className="w-full relative flex justify-center items-center">
      <div className="absolute inset-0 bg-brand-500/10 blur-[100px] rounded-full opacity-60 pointer-events-none" />
      <SharedIPhoneFrame statusBarBg={currentStatus.bg} statusBarDark={currentStatus.dark}>
        {channel === 'whatsapp' && <WhatsAppScreen customerName={customerName} />}
        {channel === 'sms' && <SmsScreen customerName={customerName} />}
        {channel === 'email' && <EmailScreen customerName={customerName} />}
        {channel === 'instagram' && <InstagramScreen />}
        {channel === 'facebook' && <FacebookScreen />}

        {/* Sleek In-Screen Native Brand Switcher Bar (Zero External Clutter) */}
        <div
          className="bg-[#0b0d11] border-t border-white/10 px-2 pt-2 pb-2.5 flex items-center justify-center gap-1 shrink-0"
          role="tablist"
          aria-label="Reputation platforms"
        >
          {innerTabs.map((tab) => {
            const active = channel === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(tab.key)}
                className={`flex-1 py-1.5 px-1 rounded-full text-[9.5px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  active ? tab.activeClass : 'bg-[#1c1c1e] text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </SharedIPhoneFrame>
    </div>
  );
}
