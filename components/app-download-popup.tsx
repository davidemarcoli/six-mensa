"use client";

import React from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { QrCode } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/app-store";

const STORES = [
    {
        name: "the App Store",
        platform: "iPhone",
        url: APP_STORE_URL,
        badge: "/download-on-the-app-store.svg",
        badgeAlt: "Download on the App Store",
        event: "app-popup-download",
    },
    {
        name: "Google Play",
        platform: "Android",
        url: PLAY_STORE_URL,
        badge: "/get-it-on-google-play.png",
        badgeAlt: "Get it on Google Play",
        event: "app-popup-download-android",
    },
];

interface AppDownloadPopupProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AppDownloadPopup({ open, onOpenChange }: AppDownloadPopupProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-h-[90dvh] overflow-y-auto sm:max-w-md"
                onOpenAutoFocus={(event) => event.preventDefault()}
            >
                <DialogHeader className="items-center text-center sm:text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-[#de3919] shadow-sm">
                        <Image
                            src="/icons/icon-512x512.png"
                            alt="SIX Mensa app icon"
                            width={36}
                            height={36}
                            className="h-9 w-9 brightness-0 invert"
                        />
                    </div>
                    <DialogTitle className="pt-2">The SIX Mensa app is here</DialogTitle>
                    <DialogDescription>
                        Today&apos;s menu on your phone &mdash; both restaurants side by side, and an optional
                        notification in the morning.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col items-center gap-4">
                    <div className="hidden w-full grid-cols-2 gap-4 sm:grid">
                        {STORES.map((store) => (
                            <div key={store.name} className="flex flex-col items-center gap-2">
                                <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-border">
                                    <QRCodeSVG
                                        value={store.url}
                                        size={144}
                                        level="M"
                                        fgColor="#18181b"
                                        bgColor="#ffffff"
                                        marginSize={0}
                                        title={`SIX Mensa on ${store.name}`}
                                        aria-label={`QR code linking to the SIX Mensa app on ${store.name}`}
                                    />
                                </div>
                                <p className="text-xs font-medium text-muted-foreground">{store.platform}</p>
                            </div>
                        ))}
                    </div>
                    <p className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                        <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                        Scan with your phone camera to install
                    </p>

                    <p className="text-sm text-muted-foreground sm:hidden">
                        You&apos;re on your phone &mdash; tap below to install.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {STORES.map((store) => (
                            <a
                                key={store.name}
                                href={store.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                data-umami-event={store.event}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={store.badge} alt={store.badgeAlt} className="h-12 w-auto" />
                            </a>
                        ))}
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-muted-foreground"
                        onClick={() => onOpenChange(false)}
                    >
                        Maybe later
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
