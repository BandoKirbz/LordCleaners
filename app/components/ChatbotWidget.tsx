"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";
import {
  MessageCircle,
  X,
  Send,
  Minimize2,
  Sparkles,
  ArrowRight,
  Phone,
} from "lucide-react";
import { PHONE_HREF, PRIMARY_CTA } from "@/lib/site";
import { generateResponse } from "../utils/smartResponseGenerator";
import { quickReplies, faqs } from "../utils/faqDatabase";
import type { FAQ } from "../utils/faqDatabase";
import type { BotResponse } from "../utils/smartResponseGenerator";

interface Message {
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
  faqs?: FAQ[];
  suggestedQuestions?: string[];
  showQuoteButton?: boolean;
  showQuickReplies?: boolean;
}

interface ChatbotWidgetProps {
  onOpenQuoteModal?: () => void;
}

const ChatbotWidget = ({ onOpenQuoteModal }: ChatbotWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [showBadge, setShowBadge] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // The mobile action bar gets out of the way while the page's own CTAs are on screen.
  const [ctaVisible, setCtaVisible] = useState(true);

  useEffect(() => {
    const targets = ["hero-cta", "final-cta", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCtaVisible(visible.size > 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Check if badge was dismissed
  useEffect(() => {
    const dismissed = sessionStorage.getItem("chatbot-badge-dismissed");
    if (!dismissed) {
      // Show badge after 2 seconds
      const timer = setTimeout(() => {
        setShowBadge(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Focus input when widget opens (but not on mobile to avoid keyboard issues)
  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      // Only auto-focus on desktop to avoid mobile keyboard issues
      const isMobile = window.innerWidth < 768;
      if (!isMobile) {
        setTimeout(() => {
          inputRef.current?.focus();
        }, 300);
      }
    }
  }, [isOpen, isMinimized]);

  // Handle ESC key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setIsMinimized(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape as any);
      return () => {
        document.removeEventListener("keydown", handleEscape as any);
      };
    }
  }, [isOpen]);

  // Note: We don't prevent body scroll for chat widget to allow page scrolling
  // Only prevent scroll for full-screen modals

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setHasInteracted(true);
    handleDismissBadge(); // opening the chat also retires the teaser

    // Add greeting message if first time
    if (messages.length === 0) {
      setMessages([
        {
          text: "Hi! How can we help you today?",
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const handleMinimize = () => {
    setIsMinimized(true);
  };

  const handleRestore = () => {
    setIsMinimized(false);
    inputRef.current?.focus();
  };

  const handleDismissBadge = () => {
    setShowBadge(false);
    sessionStorage.setItem("chatbot-badge-dismissed", "true");
  };

  const processMessage = async (userMessage: string) => {
    // Add user message
    const userMsg: Message = {
      text: userMessage,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setShowQuickReplies(false);
    setInputValue("");

    // Show typing indicator
    setIsTyping(true);

    // Simulate processing delay for natural feel
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Generate smart response
    const botResponseData: BotResponse = generateResponse(userMessage);

    // Convert to Message format
    const botResponse: Message = {
      text: botResponseData.text,
      sender: "bot",
      timestamp: new Date(),
      faqs: botResponseData.faqs,
      suggestedQuestions: botResponseData.suggestedQuestions,
      showQuoteButton: botResponseData.showQuoteButton,
      showQuickReplies: botResponseData.showQuickReplies,
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, botResponse]);
    
    // Show quick replies if response requests it
    if (botResponse.showQuickReplies) {
      setShowQuickReplies(true);
    }
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      processMessage(inputValue.trim());
    }
  };

  const handleQuickReply = (questionOrQuickReply: string | { text: string; faqId?: number }) => {
    // Check if it's a quick reply object with FAQ ID
    if (typeof questionOrQuickReply === 'object' && questionOrQuickReply.faqId) {
      // Direct FAQ lookup - bypass keyword matching
      const faq = faqs.find(f => f.id === questionOrQuickReply.faqId);
      if (faq) {
        // Add user message
        const userMsg: Message = {
          text: questionOrQuickReply.text,
          sender: "user",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMsg]);
        setShowQuickReplies(false);

        // Show typing indicator
        setIsTyping(true);

        // Simulate processing delay
        setTimeout(() => {
          setIsTyping(false);
          
          // Create bot response directly from FAQ
          const botResponse: Message = {
            text: faq.answer,
            sender: "bot",
            timestamp: new Date(),
            suggestedQuestions: getRelatedQuestions(faq.category, faq.id),
            showQuoteButton: faq.category === "pricing" || faq.category === "booking",
          };
          
          setMessages((prev) => [...prev, botResponse]);
        }, 600);
        return;
      }
    }
    
    // Fallback to regular processing for string questions
    const questionText = typeof questionOrQuickReply === 'string' 
      ? questionOrQuickReply 
      : questionOrQuickReply.text;
    processMessage(questionText);
  };

  // Helper function to get related questions based on category
  const getRelatedQuestions = (category: string, currentFaqId: number): string[] => {
    const relatedFAQs = faqs
      .filter(f => f.category === category && f.id !== currentFaqId)
      .slice(0, 3)
      .map(f => f.question);
    
    // Fallback to popular questions if not enough in same category
    if (relatedFAQs.length < 2) {
      const popular = faqs
        .filter(f => f.id !== currentFaqId)
        .slice(0, 3 - relatedFAQs.length)
        .map(f => f.question);
      return [...relatedFAQs, ...popular].slice(0, 3);
    }
    
    return relatedFAQs;
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTalkToHuman = () => {
    handleClose();
    if (onOpenQuoteModal) {
      setTimeout(() => {
        onOpenQuoteModal();
      }, 300);
    }
  };

  const formatMessage = (text: string) => {
    // Split by lines to handle line breaks
    const lines = text.split("\n");
    
    return lines.map((line, lineIdx) => {
      // Format bold text
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formattedLine = parts.map((part, partIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={partIdx} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={partIdx}>{part}</span>;
      });
      
      // Add line break if not last line
      return (
        <span key={lineIdx}>
          {formattedLine}
          {lineIdx < lines.length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      {/* Mobile action bar: the only fixed element on phones */}
      <nav
        aria-label="Quick actions"
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.6fr_1fr_1fr] gap-2 border-t border-neutral-light bg-white px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] transition-all ${
          ctaVisible && !isOpen ? "invisible translate-y-full" : "visible translate-y-0"
        }`}
      >
        <button
          type="button"
          onClick={onOpenQuoteModal}
          className="rounded-full bg-primary-blue py-3 text-sm font-bold text-white"
        >
          {PRIMARY_CTA}
        </button>
        <a
          href={PHONE_HREF}
          className="flex items-center justify-center gap-1.5 rounded-full border-2 border-neutral-light py-3 text-sm font-bold text-neutral-dark"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <button
          type="button"
          onClick={isOpen ? handleClose : handleOpen}
          aria-expanded={isOpen}
          className="flex items-center justify-center gap-1.5 rounded-full border-2 border-neutral-light py-3 text-sm font-bold text-neutral-dark"
        >
          <MessageCircle className="w-4 h-4" />
          Chat
        </button>
      </nav>

      {/* Floating Chat Button (desktop) */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40">
        {/* Badge */}
        {showBadge && !isOpen && (
          <div className="absolute bottom-20 right-0 bg-white rounded-lg shadow-xl p-3 max-w-[200px] border-2 border-primary-blue/20 animate-slideUp">
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <p className="text-sm font-semibold text-neutral-dark">
                  Ask us anything!
                </p>
                <p className="text-xs text-neutral-gray mt-1">
                  Get instant answers
                </p>
              </div>
              <button
                onClick={handleDismissBadge}
                className="text-neutral-gray hover:text-neutral-dark transition-colors"
                aria-label="Dismiss badge"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute bottom-0 right-4 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
          </div>
        )}

        {/* Chat Button */}
        <button
          onClick={isOpen ? handleClose : handleOpen}
          className={`relative w-14 h-14 md:w-16 md:h-16 bg-primary-blue text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-label={isOpen ? "Close chat" : "Open chat"}
        >
          {/* Pulse ring animation */}
          {!isOpen && (
            <div className="absolute inset-0 rounded-full bg-primary-blue animate-ping opacity-20"></div>
          )}
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>

      {/* Chat Widget */}
      {isOpen && (
        <div
          ref={widgetRef}
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 md:bottom-24 md:right-6 z-40 w-[calc(100vw-2rem)] md:w-96 h-[600px] max-h-[calc(100dvh-10rem)] md:max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col animate-slideUp"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-blue via-[#4E73E5] to-accent-cyan rounded-t-2xl p-3 md:p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-white font-bold text-base md:text-lg truncate">Chat with us</h3>
                <p className="text-white/80 text-xs">Pricing and service questions</p>
              </div>
            </div>
            <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
              {!isMinimized && (
                <button
                  onClick={handleMinimize}
                  className="text-white/80 hover:text-white active:text-white transition-colors p-2 touch-manipulation"
                  aria-label="Minimize chat"
                >
                  <Minimize2 className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={handleClose}
                className="text-white/80 hover:text-white active:text-white transition-colors p-2 touch-manipulation"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 bg-gray-50">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] md:max-w-[80%] rounded-lg p-2.5 md:p-3 ${
                        msg.sender === "user"
                          ? "bg-primary-blue text-white"
                          : "bg-gray-100 text-neutral-dark"
                      }`}
                    >
                      <p className="text-xs md:text-sm whitespace-pre-wrap leading-relaxed">
                        {formatMessage(msg.text)}
                      </p>
                      
                      {/* Suggested Questions */}
                      {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <p className="text-xs font-semibold text-neutral-gray mb-2">
                            You might also want to know:
                          </p>
                          {msg.suggestedQuestions.map((question, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleQuickReply(question)}
                              className="block w-full text-left text-xs bg-white/70 hover:bg-white active:bg-white rounded px-3 py-2.5 md:py-2 transition-colors border border-gray-200 touch-manipulation"
                            >
                              • {question}
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {/* FAQ Cards */}
                      {msg.faqs && msg.faqs.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {msg.faqs.map((faq) => (
                            <button
                              key={faq.id}
                              onClick={() => handleQuickReply(faq.question)}
                              className="block w-full text-left text-xs bg-white/70 hover:bg-white active:bg-white rounded px-3 py-2.5 md:py-2 transition-colors border border-gray-200 touch-manipulation"
                            >
                              {faq.question}
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {/* Quote Button */}
                      {msg.showQuoteButton && (
                        <button
                          onClick={handleTalkToHuman}
                          className="mt-3 w-full bg-primary-blue text-white rounded-lg px-4 py-3 md:py-2 text-sm font-semibold hover:bg-primary-blue-hover active:bg-primary-blue-hover transition-colors flex items-center justify-center gap-2 touch-manipulation"
                        >
                          {PRIMARY_CTA}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Replies (Initial State or when requested) */}
                {showQuickReplies && (
                  <div className="space-y-2">
                    <p className="text-sm text-neutral-gray mb-2">
                      {messages.length <= 1 ? "Quick questions:" : "Try asking:"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickReplies.map((reply, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickReply(reply)}
                          className="px-3 py-2 md:px-4 md:py-2 rounded-full border-2 border-primary-blue text-primary-blue text-xs md:text-sm font-medium hover:bg-primary-blue hover:text-white active:bg-primary-blue active:text-white transition-all touch-manipulation"
                        >
                          {typeof reply === 'string' ? reply : reply.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 md:p-4 border-t border-gray-200 bg-white rounded-b-2xl">
                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your question..."
                    className="flex-1 px-3 md:px-4 py-2.5 md:py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue text-sm"
                    aria-label="Type your question"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                    className="w-11 h-11 md:w-10 md:h-10 bg-primary-blue text-white rounded-full flex items-center justify-center hover:bg-primary-blue-hover active:bg-primary-blue-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation flex-shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2 flex-wrap gap-1">
                  <button
                    onClick={handleTalkToHuman}
                    className="text-xs text-primary-blue hover:underline active:underline flex items-center gap-1 touch-manipulation py-1"
                  >
                    Talk to a human
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <p className="text-xs text-neutral-gray">
                    Automated assistant
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Minimized State */}
          {isMinimized && (
            <div className="flex-1 flex items-center justify-center p-4">
              <button
                onClick={handleRestore}
                className="text-primary-blue hover:text-primary-blue-hover transition-colors"
                aria-label="Restore chat"
              >
                <MessageCircle className="w-8 h-8" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;

