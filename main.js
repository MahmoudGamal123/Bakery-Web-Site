/**
 * Bakery Website - Main JavaScript
 * Handles navigation, scroll effects, and theme customization
 */

(function($) {
    'use strict';

    // Configuration constants
    const CONFIG = {
        NAV_SCROLL_OFFSET: 50,
        SCROLL_ANIMATION_DURATION: 1000,
        FADE_DURATION: 500,
        NAV_ACTIVE_COLOR: '#8E7754',
        COLOR_BOX_ANIMATION_DURATION: 1000
    };

    // Color themes configuration
    const COLOR_THEMES = [
        'lightgreen',
        'tomato',
        '#09c',
        'orange',
        'darkblue'
    ];

    /**
     * Initialize scroll event handlers
     */
    function initScrollHandlers() {
        const $window = $(window);
        const $aboutSection = $('.about');
        const $fixedNavBar = $('.fixed-nav-bar');
        const $btnUp = $('#btnUp');

        if ($aboutSection.length === 0) return;

        const aboutOffset = $aboutSection.offset().top;

        $window.on('scroll', function() {
            const wScroll = $window.scrollTop();
            
            if (wScroll > aboutOffset - CONFIG.NAV_SCROLL_OFFSET) {
                $fixedNavBar.css('background-color', CONFIG.NAV_ACTIVE_COLOR);
                $btnUp.fadeIn(CONFIG.FADE_DURATION);
            } else {
                $fixedNavBar.css('background-color', 'transparent');
                $btnUp.fadeOut(CONFIG.FADE_DURATION);
            }
        });
    }

    /**
     * Initialize scroll-to-top button
     */
    function initScrollToTop() {
        $('#btnUp').on('click', function() {
            $('body, html').animate({ scrollTop: 0 }, CONFIG.SCROLL_ANIMATION_DURATION);
        });
    }

    /**
     * Initialize smooth scroll for anchor links
     */
    function initSmoothScroll() {
        $('a[href^="#"]').on('click', function(e) {
            e.preventDefault();
            const href = $(e.currentTarget).attr('href');
            const $target = $(href);
            
            if ($target.length > 0) {
                const sectionOffset = $target.offset().top;
                $('html, body').animate({ scrollTop: sectionOffset }, CONFIG.SCROLL_ANIMATION_DURATION);
            }
        });
    }

    /**
     * Initialize loading screen
     */
    function initLoadingScreen() {
        const $optionBox = $('#optionBox');
        const $loading = $('#loading');
        const $body = $('body');
        const colorBoxWidth = $('.colors-box').outerWidth();

        // Position option box off-screen initially
        $optionBox.css('left', `-${colorBoxWidth}px`);
        
        // Fade out loading screen and enable scrolling
        $loading.fadeOut(1000, function() {
            $body.css('overflow-y', 'auto');
        });
    }

    /**
     * Initialize theme toggle panel
     */
    function initThemeToggle() {
        const $optionBox = $('#optionBox');
        const $toggleBtn = $('#toggleBtn');

        $toggleBtn.on('click', function() {
            const colorBoxWidth = $('.colors-box').outerWidth();
            const currentLeft = parseInt($optionBox.css('left'), 10);

            if (currentLeft === 0) {
                $optionBox.animate({ left: `-${colorBoxWidth}px` }, CONFIG.COLOR_BOX_ANIMATION_DURATION);
            } else {
                $optionBox.animate({ left: '0px' }, CONFIG.COLOR_BOX_ANIMATION_DURATION);
            }
        });
    }

    /**
     * Initialize color theme selector
     */
    function initColorThemes() {
        const $colorItems = $('.color-item');

        // Apply colors to theme buttons
        COLOR_THEMES.forEach((color, index) => {
            if (index < $colorItems.length) {
                $colorItems.eq(index).css('background-color', color);
            }
        });

        // Handle color selection
        $colorItems.on('click', function(e) {
            const bgColor = $(e.currentTarget).css('background-color');
            $('h1, h2, p').css('color', bgColor);
        });
    }

    /**
     * Initialize all components when DOM is ready
     */
    $(document).ready(function() {
        initScrollHandlers();
        initScrollToTop();
        initSmoothScroll();
        initLoadingScreen();
        initThemeToggle();
        initColorThemes();
    });

})(jQuery);