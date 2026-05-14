"use client";
import { useEffect } from "react";
import { track } from "@/lib/umami";

export default function PageViewTracker() {
    useEffect(() => {
        track("portfolio_opened");
    }, []);
    return null;
}
