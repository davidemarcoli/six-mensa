"use client";

import React from "react";
import { Smartphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppDownloadPopup } from "@/components/app-download-popup";
import useStore from "@/lib/store";

const POPUP_SEEN_KEY = "app-download-popup-seen-v2";
const BANNER_DISMISSED_KEY = "app-banner-dismissed";

export function AppBanner() {
    const { color } = useStore();
    const [visible, setVisible] = React.useState(false);
    const [popupOpen, setPopupOpen] = React.useState(false);

    React.useEffect(() => {
        try {
            setVisible(localStorage.getItem(BANNER_DISMISSED_KEY) !== "true");
        } catch {
            setVisible(true);
        }
    }, []);

    React.useEffect(() => {
        let seen = false;
        try {
            seen = localStorage.getItem(POPUP_SEEN_KEY) === "true";
        } catch {
            seen = true;
        }
        if (seen) return;

        const timer = setTimeout(() => {
            try {
                localStorage.setItem(POPUP_SEEN_KEY, "true");
            } catch {
                // ignore
            }
            setPopupOpen(true);
        }, 1200);

        return () => clearTimeout(timer);
    }, []);

    function dismiss() {
        setVisible(false);
        try {
            localStorage.setItem(BANNER_DISMISSED_KEY, "true");
        } catch {
            // ignore
        }
    }

    return (
        <>
            {visible && (
                <div className="border-b bg-muted/50">
                    <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
                        <Smartphone className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" aria-hidden="true" />

                        <p className="min-w-0 flex-1 text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">
                                The <span style={{ color }}>SIX Mensa</span> app is out now.
                            </span>{" "}
                            <span className="hidden sm:inline">
                                Today&apos;s menu on your home screen, both restaurants side by side, and an optional
                                notification in the morning. Available for iOS and Android.{" "}
                            </span>
                        </p>

                        <Button
                            size="sm"
                            className="shrink-0"
                            data-umami-event="app-banner-open"
                            onClick={() => setPopupOpen(true)}
                        >
                            Get the app
                        </Button>

                        <button
                            type="button"
                            onClick={dismiss}
                            aria-label="Dismiss"
                            className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                            <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            )}

            <AppDownloadPopup open={popupOpen} onOpenChange={setPopupOpen} />
        </>
    );
}