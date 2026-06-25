"use client";

import DOMPurify from "dompurify";
import { useMemo } from "react";

export default function SafeHTML({content, className = "",}) {
    const sanitizedHTML = useMemo(() => {
        return DOMPurify.sanitize(content, {
            ALLOWED_TAGS: [
                "strong",
                "b",
                "i",
                "em",
                "p",
                "br",
                "span",
            ],
            ALLOWED_ATTR: ["class"],
        });
    }, [content]);

    return (
        <div
            className={className}
            dangerouslySetInnerHTML={{
                __html: sanitizedHTML,
            }}
        />
    );
}