(() => {
    const frame = document.querySelector('.hero-media iframe');
    const container = frame?.parentElement;
    if (!frame || !container) return;

    // Use this page's address so YouTube can identify the embed.
    const pageOrigin = window.location.origin;
    const embedOrigin = pageOrigin === 'null' ? 'https://esmes31.github.io' : pageOrigin;
    const videoUrl = new URL(frame.src);
    videoUrl.searchParams.set('enablejsapi', '1');
    videoUrl.searchParams.set('origin', embedOrigin);
    frame.src = videoUrl.toString();

    const fitFrame = () => {
        const { width, height } = container.getBoundingClientRect();
        if (!width || !height) return;

        // Keep the 16:9 video proportional and cover the entire hero viewport.
        const unit = Math.max(width / 16, height / 9);
        frame.style.width = `${16 * unit}px`;
        frame.style.height = `${9 * unit}px`;
    };

    new ResizeObserver(fitFrame).observe(container);
    fitFrame();
})();
