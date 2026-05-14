import { useState, useTransition } from "react";
import { submitContactForm } from "@/apiData/api";
import { track } from "@/lib/umami";

export const useContactForm = () => {
    const [isPending, startTransition] = useTransition();
    const [status, setStatus] = useState({ type: null, message: "" });

    const submit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        startTransition(async () => {
            const result = await submitContactForm(data);

            if (result.success) {
                track("contact_form_submitted");
                setStatus({
                    type: "success",
                    message: result.message || "Thank you! Your message has been sent successfully.",
                });
                form.reset();
                setTimeout(() => {
                    setStatus({ type: null, message: "" });
                }, 5000);
            } else {
                setStatus({
                    type: "error",
                    message: result.error || "Something went wrong. Please try again.",
                });
            }
        });
    };

    return { isPending, status, submit };
};
