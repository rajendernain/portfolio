export function track(eventName, data = {}) {
    if (typeof window === "undefined") return;
    if (window.umami) {
        window.umami.track(eventName, data);
        return;
    }
    // Umami not yet loaded — retry once it is
    const interval = setInterval(() => {
        if (window.umami) {
            clearInterval(interval);
            window.umami.track(eventName, data);
        }
    }, 100);
    // Give up after 5s
    setTimeout(() => clearInterval(interval), 5000);
}
