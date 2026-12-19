"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { KONA_PATH, trackAppointmentScheduled } from "../lib/openai-ads";

const BOOKING_MESSAGE_ORIGIN = "https://tridot.com";

type BookingContextValue = {
  openBooking: (url: string) => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

function useBookingContext() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}

export function useBooking() {
  return useBookingContext();
}

function BookingModal({
  url,
  initiatedFromKona,
  onClose,
}: {
  url: string;
  initiatedFromKona: boolean;
  onClose: () => void;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const conversionSentRef = useRef(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== BOOKING_MESSAGE_ORIGIN) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (!event.data || event.data.meetingBookSucceeded !== true) return;
      if (conversionSentRef.current) return;

      conversionSentRef.current = true;
      if (initiatedFromKona) trackAppointmentScheduled();
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("message", handleMessage);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("message", handleMessage);
      document.body.style.overflow = "";
    };
  }, [initiatedFromKona, onClose]);

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-label="Close booking scheduler"
      />
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center md:items-stretch md:justify-end">
        <div className="pointer-events-auto relative flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white md:h-full md:max-w-xl md:rounded-none lg:max-w-2xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 md:px-6">
            <p className="text-sm font-medium text-foreground">Book a call</p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              Close
            </button>
          </div>
          <iframe
            ref={iframeRef}
            src={url}
            title="Schedule a call with Andreas"
            className="min-h-0 flex-1 w-full border-0"
            allow="clipboard-write"
          />
          <div className="border-t border-border px-4 py-3 text-center md:px-6">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted transition-colors hover:text-foreground"
            >
              Open scheduler in a new tab
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookingUrl, setBookingUrl] = useState<string | null>(null);
  const [initiatedFromKona, setInitiatedFromKona] = useState(false);

  const openBooking = useCallback((url: string) => {
    setInitiatedFromKona(window.location.pathname === KONA_PATH);
    setBookingUrl(url);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingUrl(null);
    setInitiatedFromKona(false);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      {bookingUrl ? (
        <BookingModal
          url={bookingUrl}
          initiatedFromKona={initiatedFromKona}
          onClose={closeBooking}
        />
      ) : null}
    </BookingContext.Provider>
  );
}

const bookingButtonClassName =
  "inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover";

export function BookingButton({
  children,
  url,
  className = "",
}: {
  children: React.ReactNode;
  url: string;
  className?: string;
}) {
  const { openBooking } = useBookingContext();

  return (
    <button
      type="button"
      onClick={() => openBooking(url)}
      className={`${bookingButtonClassName} ${className}`}
    >
      {children}
    </button>
  );
}

export function BookingLink({
  children,
  url,
  className = "",
}: {
  children: React.ReactNode;
  url: string;
  className?: string;
}) {
  const { openBooking } = useBookingContext();

  return (
    <button
      type="button"
      onClick={() => openBooking(url)}
      className={className}
    >
      {children}
    </button>
  );
}
