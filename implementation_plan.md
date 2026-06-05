# Mobile-First Luxury Optimization Plan

This plan details the visual, touch, and structural enhancements to optimize the **Sahil Hair Clinic** website for mobile devices (90% of user traffic). We will transition the layout from a scaled-down desktop structure into a native, high-performance mobile-first experience using hardware-accelerated CSS gestures, large touch targets, and simplified animations.

## User Review Required

> [!IMPORTANT]
> - **Pinned Showcase -> Swipeable Slider**: On mobile viewports (< 1024px), the desktop pinned showcase is hidden. It is replaced by a native CSS scroll-snap slider (`.showcase-mobile-slider`) allowing guests to swipe through the 6 grooming stages with touch gestures.
> - **Single-Row Reviews**: On mobile screens (< 768px), the second moving marquee row is hidden. The first row scrolls at a reduced speed (`75s` loop) for a cleaner, readable layout.
> - **Touch-Friendly Services**: Reformat the services tab rows on mobile. They will stack into spacious glassmorphic cards with large, full-width booking buttons to fit thumbs easily.
> - **Mobile Nav Target Area**: Hamburger and drawer links will be adjusted to have at least `48px` of touch area to comply with strict accessibility and premium UX mobile guidelines.

---

## Proposed Changes

We will modify the core files in the workspace: `c:\Users\Yatharth\Documents\Sahil Hair Clinic`.

### HTML structures

#### [MODIFY] [index.html](file:///c:/Users/Yatharth/Documents/Sahil/Hair/Clinic/index.html)
- **Showcase Mobile Slider**:
  - Insert a dedicated `.showcase-mobile-slider` container inside `#showcase` containing the 6 stages. Each slide will hold a large image, category tag, title, description, and dots indicators.
- **Main Gallery Mobile Slider**:
  - Reorganize the grid wrapper `.gallery-grid` on mobile to act as a touch-swipeable row (`.gallery-mobile-swipe`) to match the Instagram-style swipe gesture requirement.
- **Services CTA upgrades**:
  - Ensure booking links `.service-book-link` have direct, readable CTA text that stands out as touch buttons on small screens.

### Styling & CSS

#### [MODIFY] [styles.css](file:///c:/Users/Yatharth/Documents/Sahil/Hair/Clinic/styles.css)
- **Showcase Responsive Toggles**:
  - Media query to hide `.showcase-sticky-container` and display `.showcase-mobile-slider` on screens `< 1024px`.
  - Style `.showcase-mobile-slider` with `overflow-x: auto`, `scroll-snap-type: x mandatory`, and hide webkit-scrollbar.
  - Style `.showcase-mobile-slide` with modern glass aesthetics, fixed aspect ratio images (`height: 300px`), and simple captions.
- **Gallery Swipe Row**:
  - On mobile (< 768px), transition the gallery grid into a horizontal snap container (`scroll-snap-type: x mandatory`) to give it a native Instagram swipe feel.
- **Services Touch Cards**:
  - Re-design `.service-row` on mobile:
    - Stack components vertically.
    - Transform `.service-book-link` into a prominent block button (`width: 100%`, gold border, padded target, text-align center).
- **Reviews Marquee Mobile adjustment**:
  - Hide `.row-2` on mobile.
  - Reduce animation speed on `.row-1` (`animation-duration: 80s`).
- **Navigation enhancements**:
  - Ensure `.menu-toggle` has a large click target (`width: 48px`, `height: 48px`, centered flex).
  - Expand vertical spacing on mobile `.nav-links a` (`padding: 1.5rem 0`, `font-size: 1.25rem`).

### Interaction logic

#### [MODIFY] [app.js](file:///c:/Users/Yatharth/Documents/Sahil/Hair/Clinic/app.js)
- **Showcase scroll-driven guard**:
  - Ensure Showcase active card selectors inside the scroll observer are executed *only* on desktop (`window.innerWidth > 1024`), preventing redundant class-toggle loops on mobile.
- **Mobile Menu active states**:
  - Verify menu drawer transitions function cleanly without any layout jank.

---

## Verification Plan

### Automated Tests
- Validate touch-target accessibility sizing (all links/buttons are >= 48px in height/width on mobile).

### Manual Verification
- Deploy and open browser developer tools on simulated mobile dimensions (iPhone, Pixel).
- Verify that the Showcase slides swipe smoothly with spring snap alignments.
- Swipe the Gallery row like an Instagram feed and check picture aspect ratios.
- Confirm only one row of reviews scrolls slowly on mobile viewports.
- Click hamburger menu and links to check thumb responsiveness and smooth scrolls.
