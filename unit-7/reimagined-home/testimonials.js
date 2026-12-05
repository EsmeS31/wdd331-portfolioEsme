(() => {
    const stories = [
        {
            title: 'We Don’t Just Study How Things Work at BYU-Idaho, We Build Them.',
            duration: '0:59',
            poster: 'https://brightspotcdn.byui.edu/dims4/default/0492149/2147483647/strip/true/crop/3360x1890+0+105/resize/800x450!/quality/90/?url=https%3A%2F%2Fbyu-idaho-brightspot-production-us-east-2.s3.us-east-2.amazonaws.com%2Fbc%2F36%2F97014cfa441796cfbfa8c04be356%2Fchris-taylor-reel-thumbnail.png',
            video: 'https://brightspotcdn.byui.edu/c9/8b/d955d7774c8bbab2e4444cd21a4f/260112-christaylor-v1-compressed.mp4'
        },
        {
            title: 'BYU-Idaho Is Affordable and Life-Changing. I Would Honestly Pay More for an Experience Like This.',
            duration: '0:30',
            poster: 'https://brightspotcdn.byui.edu/0e/55/48ae8c3f43ce8451086b796fb03d/daniel-reel-thumbnail.png',
            video: 'https://brightspotcdn.byui.edu/38/dd/2f316fdd49399b8bbca0ef970dd0/251007-danielrubio-v3-1.mp4'
        },
        {
            title: 'I’m a World Champion Pizza Maker, and BYU-Idaho Helped Me Get There.',
            duration: '1:05',
            poster: 'https://brightspotcdn.byui.edu/dims4/default/420b100/2147483647/strip/true/crop/3360x1890+0+105/resize/800x450!/quality/90/?url=https%3A%2F%2Fbyu-idaho-brightspot-production-us-east-2.s3.us-east-2.amazonaws.com%2F6f%2Ff0%2F797bca184ec5a4caf440d946ba1d%2Femily-reel-thumbnail.png',
            video: 'https://brightspotcdn.byui.edu/e6/45/22657d164e988cde06d8d58d4196/250918-emilyjoyner-website-v1-1.mp4'
        },
        {
            title: 'Coming to BYU-Idaho Has Opened Doors for Me That Wouldn’t Have Been Opened Anywhere Else.',
            duration: '0:50',
            poster: 'https://brightspotcdn.byui.edu/a8/40/ef2cc69742869fe6ec936923889f/mitchell-reel-thumbnail.png',
            video: 'https://brightspotcdn.byui.edu/6f/7e/7732380a4a1e96ed70c0f17ba198/251007-mitchell-v3-1.mp4'
        }
    ];

    const track = document.querySelector('#testimonial-track');
    const viewport = document.querySelector('#carousel-viewport');
    const dots = document.querySelector('#carousel-dots');
    const previous = document.querySelector('#story-previous');
    const next = document.querySelector('#story-next');
    const dialog = document.querySelector('#story-dialog');
    const dialogTitle = document.querySelector('#dialog-title');
    const dialogVideo = document.querySelector('#dialog-video');
    const closeDialog = document.querySelector('#dialog-close');
    if (!track || !viewport || !dots || !dialog || !dialogVideo) return;

    let activeIndex = 0;
    let lastOpener = null;
    const playIcon = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 11.5v25l20-12.5z" fill="currentColor"/></svg>';

    stories.forEach((story, index) => {
        const slide = document.createElement('article');
        slide.className = 'testimonial-slide';
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', `Story ${index + 1} of ${stories.length}`);
        slide.innerHTML = `
            <div class="testimonial-media" tabindex="-1" role="group">
                <img class="testimonial-poster" src="${story.poster}" alt="" loading="lazy">
                <span class="testimonial-duration">${story.duration}</span>
                <button class="testimonial-play" type="button" aria-label="Play story: ${story.title}">${playIcon}</button>
            </div>
            <div class="testimonial-details">
                <h3 class="testimonial-title"><span class="testimonial-opening-quote" aria-hidden="true">“</span>${story.title}<span class="testimonial-closing-quote" aria-hidden="true">”</span></h3>
                <button class="watch-story" type="button" aria-label="Watch story: ${story.title}">Watch Story <span aria-hidden="true">→</span></button>
            </div>`;
        track.append(slide);

        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', `Show story ${index + 1}: ${story.title}`);
        dot.addEventListener('click', () => selectStory(index));
        dots.append(dot);

        const media = slide.querySelector('.testimonial-media');
        const playButton = slide.querySelector('.testimonial-play');
        media.setAttribute('aria-label', `Open story: ${story.title}`);
        media.addEventListener('click', (event) => {
            if (slide.classList.contains('is-side')) {
                selectStory(index);
            } else if (!event.target.closest('button')) {
                openStory(index, media);
            }
        });
        media.addEventListener('keydown', (event) => {
            if (event.target === media && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault();
                openStory(index, media);
            }
        });
        playButton.addEventListener('click', (event) => openStory(index, event.currentTarget));
        slide.querySelector('.watch-story').addEventListener('click', (event) => openStory(index, event.currentTarget));
    });

    const slides = Array.from(track.querySelectorAll('.testimonial-slide'));
    const dotButtons = Array.from(dots.querySelectorAll('.carousel-dot'));
    function positionSlides() {
        const activeWidth = slides[0]?.getBoundingClientRect().width || 0;
        const isMobile = window.matchMedia('(max-width: 560px)').matches;
        slides.forEach((slide, index) => {
            let offset = (index - activeIndex + stories.length) % stories.length;
            if (offset > stories.length / 2) offset -= stories.length;
            const isActive = offset === 0;
            const isSide = Math.abs(offset) === 1;
            const isVisible = isActive || isSide;
            const scale = isActive ? 1 : isMobile ? 0.82 : 0.78;
            const travel = offset * activeWidth * (isMobile ? 0.94 : 0.83);

            slide.classList.toggle('is-active', isActive);
            slide.classList.toggle('is-side', isSide);
            slide.classList.toggle('is-hidden', !isVisible);
            slide.style.zIndex = String(isActive ? 3 : isSide ? 2 : 0);
            slide.style.transform = `translateX(${travel}px) scale(${scale})`;
            slide.setAttribute('aria-hidden', String(!isActive));
            slide.querySelector('.testimonial-media').tabIndex = isActive ? 0 : -1;
            slide.querySelector('.testimonial-play').tabIndex = isActive ? 0 : -1;
            slide.querySelector('.watch-story').tabIndex = isActive ? 0 : -1;
        });
    }

    function selectStory(index) {
        activeIndex = (index + stories.length) % stories.length;
        dotButtons.forEach((dot, dotIndex) => dot.setAttribute('aria-current', String(dotIndex === activeIndex)));
        positionSlides();
    }

    function openStory(index, opener) {
        const story = stories[index];
        if (!story || dialog.open) return;
        lastOpener = opener;
        dialogTitle.textContent = story.title;
        dialogVideo.setAttribute('aria-label', `Video testimonial: ${story.title}`);
        dialogVideo.poster = story.poster;
        dialogVideo.src = story.video;
        dialogVideo.load();
        dialog.showModal();
    }

    function resetDialogVideo() {
        dialogVideo.pause();
        dialogVideo.removeAttribute('src');
        dialogVideo.removeAttribute('poster');
        dialogVideo.load();
        if (lastOpener) lastOpener.focus();
    }

    previous.addEventListener('click', () => selectStory(activeIndex - 1));
    next.addEventListener('click', () => selectStory(activeIndex + 1));
    viewport.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            selectStory(activeIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            selectStory(activeIndex + 1);
        }
    });
    window.addEventListener('resize', positionSlides, { passive: true });
    closeDialog.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', resetDialogVideo);
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
    selectStory(0);
})();
