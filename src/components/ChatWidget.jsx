import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { BorderBeam } from './ui/border-beam';
import { askRithvik, chatGreeting, chatSuggestions } from '../utils/askRithvik';
import { portfolioData } from '../data/portfolioData.js';
import { editionGreeting, editionLabels, editionSuggestions } from '../utils/editionChat.js';

const copy = portfolioData.site.chat;
const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])';

const PANEL = {
  width: 348,
  maxWidth: 'calc(100vw - 32px)',
  borderRadius: 20,
  background: '#1d1d1d',
  boxShadow: 'inset 0 0 0 1px rgba(44,47,54,0.52), inset 0 0 50px 0 rgba(255,255,255,0.02), 0 24px 60px -20px rgba(0,0,0,0.55)',
  overflow: 'hidden',
  position: 'relative',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

const CHIP = {
  borderRadius: 36,
  background: 'rgba(255,255,255,0.04)',
  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.02), inset 0 1px 0 0 rgba(255,255,255,0.04)',
};

const isInternal = (href) => href.startsWith('#');

const ChatWidget = ({ edition = null }) => {
  const reduceMotion = useReducedMotion();
  const labels = edition ? editionLabels(edition) : null;
  const suggestions = edition ? editionSuggestions(edition) : chatSuggestions;
  const greeting = edition ? editionGreeting(edition) : chatGreeting;
  const title = labels?.title || copy.title;
  const subtitle = labels?.subtitle || copy.subtitle;
  const placeholder = labels?.placeholder || copy.placeholder;
  const openLabel = labels?.openLabel || copy.openLabel;
  const openShort = labels?.openShort || copy.openShort;
  const accent = edition?.accent || '';

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: greeting, links: [] }]);

  const bubbleRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const close = () => {
    setOpen(false);
    window.requestAnimationFrame(() => bubbleRef.current?.focus());
  };

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const panel = panelRef.current;
    if (!panel) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...panel.querySelectorAll(FOCUSABLE)].filter(
        (node) => !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, thinking]);

  useEffect(() => {
    setMessages([{ from: 'bot', text: greeting, links: [] }]);
    setDraft('');
    setThinking(false);
  }, [edition?.slug, greeting]);

  const send = async (text) => {
    const question = text.trim();
    if (!question || thinking) return;
    setDraft('');
    setMessages((previous) => [...previous, { from: 'user', text: question, links: [] }]);
    setThinking(true);
    const answer = await askRithvik(question, edition);
    if (!reduceMotion) await new Promise((resolve) => window.setTimeout(resolve, 350));
    setMessages((previous) => [...previous, { from: 'bot', text: answer.text, links: answer.links || [] }]);
    setThinking(false);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      send(draft);
    }
  };

  const showSuggestions = messages.length === 1;

  return (
    <div
      className="chat-widget print:hidden fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 md:bottom-6 md:right-6"
      data-chat-widget={edition?.slug || 'default'}
    >
      <LazyMotion features={domAnimation}>
        <AnimatePresence>
          {open && (
            <m.div
              key="panel"
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'bottom right' }}
            >
            <BorderBeam size="md" colorVariant="colorful">
              <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="ask-rithvik-title"
                style={PANEL}
              >
                <div className="flex items-center justify-between px-4 pb-2 pt-3">
                  <div>
                    <h2 id="ask-rithvik-title" className="text-[13px] font-medium leading-4 text-[#e6e7ea]">
                      {title}
                    </h2>
                    <p className="text-[11px] leading-4 text-[#6b6e75]">{subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={close}
                    aria-label={copy.closeLabel}
                    className="flex h-7 w-7 items-center justify-center text-[#8b9099] transition-colors hover:text-[#e6e7ea]"
                    style={CHIP}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </div>

                <div
                  ref={listRef}
                  aria-live="polite"
                  className="flex flex-col gap-2 overflow-y-auto px-3 pb-2"
                  style={{ maxHeight: 'min(52svh, 380px)' }}
                >
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`max-w-[88%] px-3 py-2 text-[13px] leading-[18px] ${
                        message.from === 'user' ? 'self-end text-[#1d1d1d]' : 'self-start text-[#caccd2]'
                      }`}
                      style={
                        message.from === 'user'
                          ? { borderRadius: 14, background: '#e6e7ea' }
                          : { borderRadius: 14, ...CHIP }
                      }
                    >
                      <p className="whitespace-pre-line break-words">{message.text}</p>
                      {message.links.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {message.links.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              onClick={isInternal(item.href) ? close : undefined}
                              {...(isInternal(item.href) || item.href.startsWith('mailto:')
                                ? {}
                                : { target: '_blank', rel: 'noreferrer' })}
                              className="inline-flex h-6 items-center px-2.5 text-[12px] text-[#e6e7ea] underline-offset-2 hover:underline"
                              style={CHIP}
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {thinking && (
                    <div className="self-start px-3 py-2 text-[13px] text-[#6b6e75]" style={{ borderRadius: 14, ...CHIP }}>
                      {copy.thinking}
                    </div>
                  )}
                  {showSuggestions && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => send(suggestion)}
                          className={`${edition ? 'min-h-6 h-auto py-1 text-left' : 'h-6'} max-w-full px-2.5 text-[12px] leading-[14px] text-[#caccd2] transition-colors hover:text-white`}
                          style={
                            edition && accent
                              ? { ...CHIP, boxShadow: `inset 0 0 0 1px ${accent}55, inset 0 1px 0 0 rgba(255,255,255,0.04)` }
                              : CHIP
                          }
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <form
                  className="m-2 mt-1 flex items-end gap-2 p-1.5 pl-3"
                  style={{ borderRadius: 14, background: 'rgba(255,255,255,0.03)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)' }}
                  onSubmit={(event) => {
                    event.preventDefault();
                    send(draft);
                  }}
                >
                  <label htmlFor="ask-rithvik-input" className="sr-only">
                    {copy.questionLabel}
                  </label>
                  <textarea
                    id="ask-rithvik-input"
                    ref={inputRef}
                    rows={1}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder={placeholder}
                    className="max-h-24 min-h-[28px] flex-1 resize-none bg-transparent py-1.5 text-[13px] leading-4 text-[#e6e7ea] placeholder:text-[#4e4e4e] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label={copy.sendLabel}
                    disabled={!draft.trim() || thinking}
                    className="flex h-7 w-7 shrink-0 items-center justify-center text-[#8b8b8b] transition-colors enabled:hover:text-white disabled:opacity-50"
                    style={CHIP}
                  >
                    <ArrowUp size={16} aria-hidden="true" />
                  </button>
                </form>
              </div>
            </BorderBeam>
            </m.div>
          )}
        </AnimatePresence>
      </LazyMotion>

      <BorderBeam size="sm" colorVariant="colorful">
        <button
          ref={bubbleRef}
          type="button"
          onClick={() => (open ? close() : setOpen(true))}
          aria-label={open ? copy.closeLabel : openLabel}
          aria-expanded={open}
          className="flex h-[52px] max-w-[calc(100vw-2rem)] items-center gap-2 px-4 text-[13px] font-medium text-[#e6e7ea]"
          style={{
            borderRadius: 26,
            background: '#1d1d1d',
            boxShadow: accent
              ? `inset 0 0 0 1px ${accent}, 0 12px 32px -12px rgba(0,0,0,0.5)`
              : 'inset 0 0 0 1px rgba(44,47,54,0.52), 0 12px 32px -12px rgba(0,0,0,0.5)',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          {open ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <MessageCircle size={18} aria-hidden="true" color={accent || 'currentColor'} />
          )}
          {open ? (
            <span className="hidden sm:inline">{copy.closeShort}</span>
          ) : edition ? (
            <>
              <span className="hidden max-w-[16rem] truncate sm:inline">{openLabel}</span>
              <span className="max-w-[min(11rem,calc(100vw-6rem))] truncate sm:hidden">{openShort}</span>
            </>
          ) : (
            <span className="hidden sm:inline">{copy.openShort}</span>
          )}
        </button>
      </BorderBeam>
    </div>
  );
};

export default ChatWidget;
