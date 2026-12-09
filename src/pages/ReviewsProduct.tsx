import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  RefreshCw,
  Clock,
  Image as ImageIcon,
  MessageSquareText,
  Star,
  Share2,
  Link2,
  SlidersHorizontal,
  Sparkles,
  Heart,
  MessageCircle,
  Bookmark,
  ThumbsUp,
  Globe,
  ChevronLeft,
  ChevronRight,
  Video,
  Phone,
  Camera,
  Mic,
  Plus,
  CheckCheck,
  Archive,
  Trash2,
  Mail,
  Reply,
  Forward,
  MoreHorizontal,
  Home,
  Search,
} from 'lucide-react';
import { CTA } from '../components/CTA';
import { Process } from '../components/Process';
import { FAQSection } from '../components/FAQSection';
import { ProductPhoneFrame } from '../components/ProductPhoneFrame';
import { ScaledShowcase } from '../components/ScaledShowcase';
import { GoogleGLogo } from '../components/ReputationDemos';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type RequestApp = 'sms' | 'whatsapp' | 'email';
type RepurposeApp = 'instagram' | 'facebook' | 'website';

const REQUEST_APPS: RequestApp[] = ['whatsapp', 'sms', 'email'];
const REPURPOSE_APPS: RepurposeApp[] = ['instagram', 'facebook', 'website'];

function MiniPersonalizedCard() {
  return (
    <div className="rounded-lg bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white p-2 text-left">
      <div className="flex items-center justify-between mb-1">
        <span className="inline-flex items-center gap-0.5 text-[6px] font-bold uppercase tracking-wider text-sky-200">
          <Sparkles className="w-2 h-2 text-sky-300" />
          Maple Home
        </span>
        <span className="bg-white text-slate-900 rounded-full px-1 py-0.5 text-[6px] font-bold inline-flex items-center gap-0.5">
          <GoogleGLogo className="w-2 h-2" />
          Google
        </span>
      </div>
      <div className="text-[10.5px] font-extrabold font-display leading-tight">
        Thank you, Sarah!
      </div>
      <div className="text-[#FBBC04] text-[8.5px] leading-none tracking-wider mt-1">★★★★★</div>
    </div>
  );
}

function ReputationShowcaseGraphic() {
  const [reqApp, setReqApp] = useState<RequestApp>('whatsapp');
  const [repApp, setRepApp] = useState<RepurposeApp>('instagram');
  const [manualReq, setManualReq] = useState(false);
  const [manualRep, setManualRep] = useState(false);

  useEffect(() => {
    if (manualReq) return;
    const timer = window.setInterval(() => {
      setReqApp((prev) => REQUEST_APPS[(REQUEST_APPS.indexOf(prev) + 1) % REQUEST_APPS.length]);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [manualReq]);

  useEffect(() => {
    if (manualRep) return;
    const timer = window.setInterval(() => {
      setRepApp((prev) => REPURPOSE_APPS[(REPURPOSE_APPS.indexOf(prev) + 1) % REPURPOSE_APPS.length]);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [manualRep]);

  return (
    <ScaledShowcase designWidth={740} designHeight={440}>
      <div className="w-[740px] flex flex-row items-center justify-center gap-2 px-4 py-2 select-none">
        {/* PHONE 1: 1. REQUEST — Real WhatsApp / Real iPhone SMS / Real Gmail */}
        <div className="flex flex-col items-center shrink-0">
          <div className="mb-2 flex items-center gap-1">
            {(
              [
                { key: 'whatsapp', label: 'WhatsApp', activeBg: 'bg-[#25D366] text-white border-[#25D366]' },
                { key: 'sms', label: 'SMS', activeBg: 'bg-[#34C759] text-white border-[#34C759]' },
                { key: 'email', label: 'Gmail', activeBg: 'bg-[#EA4335] text-white border-[#EA4335]' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setManualReq(true);
                  setReqApp(item.key);
                }}
                className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold border transition-colors cursor-pointer ${
                  reqApp === item.key
                    ? item.activeBg
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {reqApp === 'whatsapp' && (
            <ProductPhoneFrame statusBarTheme="dark" statusBarBg="bg-[#075E54]">
              {/* Real WhatsApp Green Header */}
              <div className="bg-[#075E54] text-white px-2 py-1.5 flex items-center gap-1.5 shrink-0">
                <ChevronLeft className="w-3.5 h-3.5 shrink-0 -ml-0.5" />
                <div className="w-5 h-5 rounded-full bg-[#25D366] text-white font-black text-[7px] flex items-center justify-center shrink-0">
                  MH
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div className="text-[8px] font-bold truncate leading-tight">Maple Home</div>
                  <div className="text-[6px] text-emerald-200 leading-none">WhatsApp Business</div>
                </div>
                <Video className="w-2.5 h-2.5 shrink-0 opacity-90" />
                <Phone className="w-2.5 h-2.5 shrink-0 opacity-90" />
              </div>

              {/* Real WhatsApp Beige Chat Wallpaper */}
              <div className="flex-1 bg-[#ECE5DD] p-2 pb-2.5 flex flex-col justify-between text-left">
                <div>
                  <div className="mx-auto w-fit bg-[#E1F3FB] text-slate-600 text-[6.5px] font-semibold px-2 py-0.5 rounded mb-1.5">
                    TODAY
                  </div>
                  <div className="bg-white rounded-lg rounded-tl-xs p-1.5 shadow-2xs space-y-1">
                    <MiniPersonalizedCard />
                    <p className="text-[7px] text-slate-800 leading-snug px-0.5">
                      Hi Sarah! This is Mark, if you loved working with Maple Home Services, would you mind leaving us a review? We really appreciate it!
                    </p>
                    <div className="text-[7px] font-semibold text-[#027EB5] underline px-0.5 truncate">
                      g.page/r/maple-home/review
                    </div>
                    <div className="flex items-center justify-end gap-0.5 text-[6px] text-slate-400">
                      <span>2:14 PM</span>
                      <CheckCheck className="w-2.5 h-2.5 text-[#34B7F1]" />
                    </div>
                  </div>
                </div>

                {/* Real WhatsApp Bottom Bar */}
                <div className="flex items-center gap-1 pt-1">
                  <div className="flex-1 bg-white rounded-full px-2 py-1 text-[7px] text-slate-400 flex items-center justify-between shadow-2xs">
                    <span>Message</span>
                    <Camera className="w-2.5 h-2.5 text-slate-400" />
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#075E54] text-white flex items-center justify-center shrink-0">
                    <Mic className="w-2.5 h-2.5" />
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>
          )}

          {reqApp === 'sms' && (
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-[#F6F6F6]">
              {/* Real iOS Messages Header */}
              <div className="bg-[#F6F6F6] border-b border-slate-200 px-2 py-1.5 flex items-center justify-between shrink-0">
                <ChevronLeft className="w-3.5 h-3.5 text-[#007AFF] -ml-0.5" />
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-slate-400 text-white text-[7.5px] font-bold flex items-center justify-center mb-0.5">
                    MH
                  </div>
                  <div className="flex items-center text-[7px] font-semibold text-slate-900 leading-none">
                    <span>Maple Home</span>
                    <ChevronRight className="w-2.5 h-2.5 text-slate-400" />
                  </div>
                </div>
                <Video className="w-3 h-3 text-[#007AFF]" />
              </div>

              {/* Real iOS Messages Canvas */}
              <div className="flex-1 bg-white p-2 pb-2.5 flex flex-col justify-between text-left">
                <div className="space-y-1.5">
                  <div className="text-center text-[6.5px] text-slate-400 font-medium">
                    Text Message
                    <span className="block text-[6px]">Today 2:14 PM</span>
                  </div>

                  {/* Real iOS Light Gray Bubble */}
                  <div className="bg-[#E9E9EB] rounded-2xl rounded-bl-xs p-2 space-y-1">
                    <p className="text-[7.5px] text-slate-900 leading-snug">
                      Hi Sarah! This is Mark, if you loved working with Maple Home Services, would you mind leaving us a review? We really appreciate it! Here&apos;s the link:
                    </p>
                    <div className="text-[7.5px] font-medium text-[#007AFF] underline truncate">
                      g.page/r/maple-home/review
                    </div>
                  </div>

                  {/* iOS Rich Link Card */}
                  <div className="bg-[#F2F2F7] border border-slate-200/80 rounded-xl p-1.5 flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-2xs">
                      <GoogleGLogo className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[7.5px] font-bold text-slate-900 truncate">Google Review</div>
                      <div className="text-[6.5px] text-slate-500 truncate">g.page</div>
                    </div>
                  </div>
                </div>

                {/* Real iOS Composer */}
                <div className="flex items-center gap-1 pt-1">
                  <div className="w-5 h-5 rounded-full bg-[#E9E9EB] text-slate-500 flex items-center justify-center shrink-0">
                    <Plus className="w-3 h-3" />
                  </div>
                  <div className="flex-1 border border-slate-300 rounded-full px-2 py-0.5 text-[7px] text-slate-400 flex items-center justify-between">
                    <span>Text Message</span>
                    <Mic className="w-2.5 h-2.5 text-slate-400" />
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>
          )}

          {reqApp === 'email' && (
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              {/* Real Gmail Toolbar */}
              <div className="bg-white px-2 py-1.5 border-b border-slate-100 flex items-center justify-between text-slate-600 shrink-0">
                <ChevronLeft className="w-3.5 h-3.5 -ml-0.5" />
                <div className="flex items-center gap-2">
                  <Archive className="w-2.5 h-2.5" />
                  <Trash2 className="w-2.5 h-2.5" />
                  <Mail className="w-2.5 h-2.5" />
                </div>
              </div>

              {/* Real Gmail Content */}
              <div className="flex-1 bg-white px-2 py-1.5 pb-2.5 flex flex-col justify-between text-left">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <div className="text-[8.5px] font-bold text-slate-900 leading-tight">
                        Thank you, Sarah!
                      </div>
                      <span className="inline-block bg-slate-100 text-slate-600 text-[6px] font-semibold px-1 py-0.5 rounded mt-0.5">
                        Inbox
                      </span>
                    </div>
                    <Star className="w-3 h-3 text-slate-400 shrink-0" />
                  </div>

                  <div className="flex items-center gap-1.5 py-1 border-y border-slate-100">
                    <div className="w-5 h-5 rounded-full bg-[#EA4335] text-white text-[7.5px] font-bold flex items-center justify-center shrink-0">
                      M
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[7px] font-bold text-slate-900 truncate">Maple Home Services</div>
                      <div className="text-[6px] text-slate-400">to me ⌄</div>
                    </div>
                  </div>

                  <MiniPersonalizedCard />

                  <p className="text-[6.8px] text-slate-600 leading-snug">
                    Hi Sarah! This is Mark, if you loved working with us, would you mind leaving us a review?
                  </p>

                  <div className="bg-[#1A73E8] text-white text-[7px] font-bold py-1 rounded-full text-center">
                    Leave Google Review
                  </div>
                </div>

                {/* Real Gmail Footer */}
                <div className="grid grid-cols-2 gap-1 pt-1">
                  <div className="border border-slate-300 rounded-full py-0.5 text-[6.5px] font-semibold text-slate-600 flex items-center justify-center gap-0.5">
                    <Reply className="w-2.5 h-2.5" />
                    <span>Reply</span>
                  </div>
                  <div className="border border-slate-300 rounded-full py-0.5 text-[6.5px] font-semibold text-slate-600 flex items-center justify-center gap-0.5">
                    <Forward className="w-2.5 h-2.5" />
                    <span>Forward</span>
                  </div>
                </div>
              </div>
            </ProductPhoneFrame>
          )}
        </div>

        {/* Arrow 1 -> 2 */}
        <div className="flex flex-col items-center justify-center shrink-0 z-10 w-[56px] mt-5">
          <span className="bg-white border-2 border-brand-500 text-slate-900 text-[8px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs text-center leading-tight mb-1.5">
            AUTO
            <br />
            REPLY
          </span>
          <svg className="w-11 h-7 text-brand-500" viewBox="0 0 48 28" fill="none">
            <path d="M2 16C14 8 28 8 42 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M35 8L44 16L34 21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* PHONE 2: 2. RESPOND — Authentic Google Business Profile Reviews UI */}
        <div className="flex flex-col items-center shrink-0">
          <div className="mb-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-800 text-[8px] font-extrabold shadow-2xs">
              <GoogleGLogo className="w-2.5 h-2.5" />
              Google Reviews
            </span>
          </div>

          <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
            {/* Real Google Business Profile Header */}
            <div className="bg-white px-2.5 pt-1.5 pb-0 border-b border-slate-200 text-left shrink-0">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1 min-w-0">
                  <GoogleGLogo className="w-3 h-3 shrink-0" />
                  <span className="text-[8.5px] font-bold text-slate-900 truncate">
                    Maple Home Services
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-1.5">
                <span className="text-[8px] font-bold text-slate-800">5.0</span>
                <span className="text-[#FBBC04] text-[8.5px] leading-none">★★★★★</span>
                <span className="text-[7px] text-slate-500">(148)</span>
              </div>
              {/* Authentic Google Maps Tabs with Blue Active Underline */}
              <div className="flex items-center gap-3 text-[7px] font-semibold text-slate-500">
                <span className="pb-1">Overview</span>
                <span className="pb-1 text-[#1A73E8] border-b-2 border-[#1A73E8] font-bold">
                  Reviews
                </span>
                <span className="pb-1">Photos</span>
              </div>
            </div>

            {/* Authentic Google Review + Owner Reply Thread */}
            <div className="flex-1 bg-white p-2.5 pb-3 flex flex-col justify-between text-left">
              <div className="space-y-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-5 h-5 rounded-full bg-[#7E57C2] text-white text-[7.5px] font-bold flex items-center justify-center shrink-0">
                      S
                    </div>
                    <div className="min-w-0">
                      <div className="text-[8px] font-bold text-slate-900 leading-none">Sarah M.</div>
                      <div className="text-[6.5px] text-slate-500 mt-0.5">Local Guide</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[#FBBC04] text-[9px] leading-none">★★★★★</span>
                    <span className="text-[6.5px] text-slate-400">a minute ago</span>
                  </div>
                  <p className="text-[7.5px] text-slate-700 leading-snug">
                    Fast, clean work and super easy to book. Easily the best local team in town!
                  </p>
                </div>

                {/* Authentic Google "Response from the owner" Block */}
                <div className="border-l-2 border-slate-300 pl-2 py-0.5 space-y-1 bg-slate-50/70 rounded-r-lg pr-1.5">
                  <div className="text-[7px] font-bold text-slate-900 leading-tight">
                    Response from the owner
                  </div>
                  <div className="text-[6px] text-slate-400 leading-none">Just now</div>
                  <p className="text-[7.2px] text-slate-700 leading-snug pt-0.5">
                    Thank you so much, Sarah! Mark and the team loved working on your home. Call us anytime!
                  </p>
                </div>
              </div>

              <div className="bg-[#E8F0FE] text-[#1A73E8] text-[7.5px] font-bold py-1.5 px-2 rounded-full text-center">
                Personalized Reply Posted
              </div>
            </div>
          </ProductPhoneFrame>
        </div>

        {/* Arrow 2 -> 3 */}
        <div className="flex flex-col items-center justify-center shrink-0 z-10 w-[56px] mt-5">
          <span className="bg-white border-2 border-brand-500 text-slate-900 text-[8px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs text-center leading-tight mb-1.5">
            AUTO
            <br />
            POST
          </span>
          <svg className="w-11 h-7 text-brand-500" viewBox="0 0 48 28" fill="none">
            <path d="M2 16C14 8 28 8 42 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M35 8L44 16L34 21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* PHONE 3: 3. REPURPOSE — Real Instagram / Real Facebook / Real Website Widget */}
        <div className="flex flex-col items-center shrink-0">
          <div className="mb-2 flex items-center gap-1">
            {(
              [
                {
                  key: 'instagram',
                  label: 'Instagram',
                  activeBg:
                    'bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white border-transparent',
                },
                { key: 'facebook', label: 'Facebook', activeBg: 'bg-[#1877F2] text-white border-[#1877F2]' },
                { key: 'website', label: 'Website', activeBg: 'bg-slate-900 text-white border-slate-900' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setManualRep(true);
                  setRepApp(item.key);
                }}
                className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold border transition-colors cursor-pointer ${
                  repApp === item.key
                    ? item.activeBg
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {repApp === 'instagram' && (
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              {/* Real Instagram Top Bar */}
              <div className="bg-white px-2.5 py-1 border-b border-slate-100 flex items-center justify-between shrink-0">
                <span className="font-serif italic font-black text-[11px] tracking-tight text-slate-900">
                  Instagram
                </span>
                <div className="flex items-center gap-2 text-slate-800">
                  <Heart className="w-3 h-3" />
                  <Send className="w-3 h-3" />
                </div>
              </div>

              {/* Real Instagram Post */}
              <div className="flex-1 bg-white flex flex-col justify-between text-left">
                <div>
                  {/* IG Profile Header with Rainbow Story Ring */}
                  <div className="px-2 py-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="p-[1.5px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]">
                        <div className="w-4 h-4 rounded-full bg-slate-900 text-white text-[6px] font-black flex items-center justify-center border border-white">
                          MH
                        </div>
                      </div>
                      <span className="text-[7.5px] font-bold text-slate-900">maple_home_services</span>
                    </div>
                    <MoreHorizontal className="w-3 h-3 text-slate-500" />
                  </div>

                  {/* Branded 5-Star Square IG Graphic */}
                  <div className="bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white px-3 py-5 text-center">
                    <div className="inline-flex items-center gap-1 bg-white text-slate-900 rounded-full px-1.5 py-0.5 text-[6px] font-bold mb-2">
                      <GoogleGLogo className="w-2 h-2" />
                      5-Star Google Review
                    </div>
                    <div className="text-[#FBBC04] text-[10px] tracking-widest leading-none mb-1.5">
                      ★★★★★
                    </div>
                    <div className="text-[9.5px] font-extrabold leading-snug mb-1.5">
                      &ldquo;Easily the best local team in town!&rdquo;
                    </div>
                    <div className="text-[6.5px] text-sky-200 font-semibold">Sarah M.</div>
                  </div>

                  {/* Real Instagram Action Bar */}
                  <div className="px-2 pt-1.5 flex items-center justify-between text-slate-900">
                    <div className="flex items-center gap-2">
                      <Heart className="w-3.5 h-3.5 text-[#ED4956] fill-[#ED4956]" />
                      <MessageCircle className="w-3.5 h-3.5" />
                      <Send className="w-3.5 h-3.5" />
                    </div>
                    <Bookmark className="w-3.5 h-3.5" />
                  </div>

                  {/* Caption */}
                  <div className="px-2 pt-1 text-[6.8px] text-slate-800 leading-snug">
                    <span className="font-bold">maple_home_services</span> Thank you Sarah! Another happy local homeowner.
                  </div>
                </div>

                {/* Real Instagram Bottom Nav Bar */}
                <div className="border-t border-slate-100 px-3 py-1.5 flex items-center justify-between text-slate-800">
                  <Home className="w-3 h-3" />
                  <Search className="w-3 h-3 text-slate-400" />
                  <Plus className="w-3 h-3 text-slate-400" />
                  <div className="w-3 h-3 rounded-full bg-slate-900" />
                </div>
              </div>
            </ProductPhoneFrame>
          )}

          {repApp === 'facebook' && (
            <ProductPhoneFrame statusBarTheme="dark" statusBarBg="bg-[#1877F2]">
              {/* Real Facebook Blue Top Bar */}
              <div className="bg-[#1877F2] text-white px-2.5 py-1.5 flex items-center justify-between shrink-0">
                <span className="font-extrabold text-[11px] tracking-tight">facebook</span>
                <Search className="w-3 h-3 opacity-90" />
              </div>

              {/* Real Facebook Feed Post */}
              <div className="flex-1 bg-[#F0F2F5] pt-1.5 flex flex-col justify-between text-left">
                <div className="bg-white shadow-2xs">
                  {/* FB Page Header */}
                  <div className="px-2 py-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-[#1877F2] text-white text-[7px] font-black flex items-center justify-center shrink-0">
                        MH
                      </div>
                      <div>
                        <div className="text-[7.5px] font-bold text-slate-900 leading-none">
                          Maple Home Services
                        </div>
                        <div className="flex items-center gap-1 text-[6px] text-slate-500 mt-0.5">
                          <span>Just now</span>
                          <Globe className="w-2 h-2" />
                        </div>
                      </div>
                    </div>
                    <MoreHorizontal className="w-3 h-3 text-slate-400" />
                  </div>

                  <p className="px-2 pb-1.5 text-[7px] text-slate-800 leading-snug">
                    Thank you Sarah for the 5-star review! We love serving our local community.
                  </p>

                  {/* Branded Review Graphic */}
                  <div className="bg-gradient-to-br from-[#0b192c] via-[#0d2d52] to-[#0284c7] text-white px-3 py-4 text-center">
                    <div className="text-[#FBBC04] text-[10px] tracking-widest leading-none mb-1">
                      ★★★★★
                    </div>
                    <div className="text-[9px] font-extrabold leading-snug mb-1">
                      &ldquo;Easily the best local team in town!&rdquo;
                    </div>
                    <div className="text-[6.5px] text-sky-200 font-semibold">
                      Sarah M., Google Review
                    </div>
                  </div>

                  {/* Real Facebook Like / Comment / Share Bar */}
                  <div className="px-2 py-1.5 border-t border-slate-100 grid grid-cols-3 text-[6.8px] font-bold text-slate-600">
                    <span className="flex items-center justify-center gap-0.5 text-[#1877F2]">
                      <ThumbsUp className="w-2.5 h-2.5" />
                      Like
                    </span>
                    <span className="flex items-center justify-center gap-0.5">
                      <MessageCircle className="w-2.5 h-2.5" />
                      Comment
                    </span>
                    <span className="flex items-center justify-center gap-0.5">
                      <Share2 className="w-2.5 h-2.5" />
                      Share
                    </span>
                  </div>
                </div>

                <div className="px-2 py-1.5 text-center text-[6.8px] font-bold text-[#1877F2] bg-white border-t border-slate-200">
                  Auto-Published to Your Facebook Page
                </div>
              </div>
            </ProductPhoneFrame>
          )}

          {repApp === 'website' && (
            <ProductPhoneFrame statusBarTheme="light" statusBarBg="bg-white">
              {/* Real Mobile Safari Browser Bar */}
              <div className="bg-[#F8FAFC] px-2 py-1.5 border-b border-slate-200 shrink-0">
                <div className="bg-white border border-slate-200 rounded-full px-2 py-0.5 text-[7px] font-semibold text-slate-600 flex items-center justify-center gap-1">
                  <Globe className="w-2.5 h-2.5 text-brand-500" />
                  <span>your-website.com</span>
                </div>
              </div>

              {/* Real Website Reviews Widget */}
              <div className="flex-1 bg-white p-2 pb-2.5 flex flex-col justify-between text-left">
                <div className="space-y-1.5">
                  <div className="text-center pt-0.5">
                    <div className="text-[8.5px] font-extrabold text-slate-900">
                      What Our Customers Say
                    </div>
                    <div className="flex items-center justify-center gap-1 mt-0.5">
                      <GoogleGLogo className="w-2.5 h-2.5" />
                      <span className="text-[7.5px] font-extrabold text-slate-900">5.0</span>
                      <span className="text-[#FBBC04] text-[8px] leading-none">★★★★★</span>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] border border-brand-500/30 rounded-xl p-2 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[7.5px] font-bold text-slate-900">Sarah M.</span>
                      <GoogleGLogo className="w-2.5 h-2.5" />
                    </div>
                    <div className="text-[#FBBC04] text-[8px] leading-none">★★★★★</div>
                    <p className="text-[7px] text-slate-600 leading-snug">
                      &ldquo;Fast, clean work and super easy to book. Easily the best local team in town!&rdquo;
                    </p>
                  </div>

                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-2 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[7.5px] font-bold text-slate-900">David R.</span>
                      <GoogleGLogo className="w-2.5 h-2.5" />
                    </div>
                    <div className="text-[#FBBC04] text-[8px] leading-none">★★★★★</div>
                    <p className="text-[7px] text-slate-600 leading-snug">
                      &ldquo;Showed up on time and left everything spotless. Highly recommend!&rdquo;
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900 text-white text-[7px] font-bold py-1.5 rounded-full text-center">
                  Added to Your Site Automatically
                </div>
              </div>
            </ProductPhoneFrame>
          )}
        </div>
      </div>
    </ScaledShowcase>
  );
}

const reputationFeatures = [
  {
    icon: Send,
    title: 'Automated Review Requests',
    desc: 'Send Google review invites automatically via SMS, email, and WhatsApp based on your plan.',
  },
  {
    icon: RefreshCw,
    title: 'Review Reactivation',
    desc: 'Reconnect with past customers and turn old jobs into fresh Google reviews.',
  },
  {
    icon: Clock,
    title: 'Automated Follow-Ups',
    desc: 'Polite reminders go out automatically until a customer responds, with zero manual chasing.',
  },
  {
    icon: ImageIcon,
    title: 'Personalized Images',
    desc: 'Send custom images with each customer’s name through email and WhatsApp.',
  },
  {
    icon: MessageSquareText,
    title: 'Automated Review Replies',
    desc: 'Reply to new Google reviews automatically with warm, professional responses.',
  },
  {
    icon: Star,
    title: 'Website Social Proof',
    desc: 'Display live Google reviews directly on your website so visitors trust you right away.',
  },
  {
    icon: Share2,
    title: 'Social Media Posting',
    desc: 'Turn real customer reviews into clean social posts shared across your channels.',
  },
  {
    icon: Link2,
    title: 'Custom CRM Integration',
    desc: 'Connect with your existing job or CRM tools where supported so invites fire automatically.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Simple Management',
    desc: 'Everything is set up and managed for you without messy software to learn.',
  },
];

export function ReviewsProductPage() {
  useDocumentMeta(
    'Reputation System | IZAD SYSTEMS',
    'Get more Google reviews automatically through SMS, email, and WhatsApp with zero manual chasing.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero Section — Exact Same Clean Layer & Proportions as Functional Website */}
      <section className="bg-[#F4F6F9] border-b border-slate-100 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-slate-900 font-display leading-tight">
              Reputation System
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 text-left items-stretch">
            <div className="flex flex-col gap-4 lg:col-span-1">
              {[
                {
                  title: 'Request Reviews',
                  desc: "Automatically send review invites with a personalized image featuring each customer's name via SMS, email, and WhatsApp, plus polite follow-ups.",
                },
                {
                  title: 'Respond to Your Reviews',
                  desc: 'Automatically reply to your Google reviews for you in a warm, personalized manner so your profile stays active and trustworthy.',
                },
                {
                  title: 'Repurpose Your 5-Star Reviews',
                  desc: 'Automatically add your 5-star reviews to your website and turn them into social media posts published across your channels for you.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] flex-1 flex flex-col justify-center"
                >
                  <h2 className="text-lg font-extrabold text-slate-900 font-display mb-1.5">
                    {card.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-2 flex flex-col">
              <div className="w-full bg-white rounded-2xl overflow-hidden relative border border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.06)] flex-1 flex items-center justify-center p-3 sm:p-5">
                <ReputationShowcaseGraphic />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean, Minimalist 3x3 Feature Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-600 mb-2.5">
              What Is Included
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-[1.1] mb-4">
              <span className="block">Everything You Need to</span>
              <span className="block text-brand-600 mt-1">Grow Your Local Trust</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 text-balance">
              Set up and managed for you so you keep earning reviews while focused on your customers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {reputationFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white border border-slate-200/90 rounded-2xl p-7 hover:border-brand-500/40 transition-colors shadow-[0_6px_24px_rgba(15,23,42,0.04)] text-left"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-50 border border-brand-500/15 text-brand-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 font-display mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/pricing#reputation-pricing"
              className="inline-flex items-center justify-center bg-brand-500 text-white border-2 border-brand-500 hover:bg-white hover:text-brand-600 hover:border-brand-500 px-9 py-3.5 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-[0.05em] transition-colors duration-150"
            >
              See Reputation Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Getting Started Process */}
      <Process />

      {/* Reputation FAQs */}
      <FAQSection
        filter="reputation"
        title="Reputation System FAQs"
        subtitle="Clear answers about review requests, trials, and how everything works."
      />

      {/* Final CTA */}
      <CTA />
    </div>
  );
}
