# Airbnb UI Clone - Project Context

## Project Overview

This project is an Airbnb-inspired vacation rental interface built as a modern web application. The application showcases a responsive, user-centric design for browsing and booking vacation rentals. It is built with:

- **Framework**: Next.js 16 with App Router
- **UI Library**: React
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Architecture**: Mobile-first responsive design

The project demonstrates best practices in component-driven development, state management, and responsive UI patterns, with a focus on creating an intuitive user experience for discovering and booking vacation properties.

## Target User & Goal

**Target User**: Travelers aged 25-55 who are actively searching for vacation rental accommodations.

**What They're Trying to Accomplish**: Users need to quickly discover and browse vacation properties that match their interests. They want an intuitive interface to search by keyword, filter by category, compare properties by price, view detailed information, and understand booking options with transparent pricing and guest capacity.

## Required Pages

### 1. Home Page (`/`)

The landing page for browsing featured vacation rentals with search and category filtering.

**Key Elements**:
- Navbar with logo, search input, and user menu icons
- Real-time search filtering using useState
- Horizontal category filters with icons and labels (tracked using useState)
- Responsive listing cards with photo placeholders, title, price per night, and star rating
- Simulated data loading using useEffect and setTimeout with visible loading state
- Single-column mobile layout (375px); multiple columns on desktop (768px+)

### 2. Catalog Page (`/catalog`)

The search results page displaying properties with sorting functionality.

**Key Elements**:
- Results count
- Ascending and descending price sorting using useState
- Reused ListingCard component from Home page
- Responsive grid of results (single column on mobile, multiple columns on desktop)
- Gray map placeholder positioned to the right on desktop and below cards on mobile

### 3. Room Detail Page (`/rooms/[id]`)

The property details page with comprehensive listing information and booking interface.

**Key Elements**:
- Simulated room data loading using useEffect, setTimeout, and URL id with visible loading state
- Photo gallery with Previous/Next buttons using useState for image navigation
- Listing header with title, star rating, review count, and location
- Host information with avatar placeholder, host name, and years hosting
- Amenities grid with icons and labels
- Booking card with price per night, guest counter (minimum/maximum limits), and CTA button
- Back navigation to Catalog page using Next.js Link

## Planned Components by Page

### Home Page Components
- `Navbar` - Navigation bar with logo and menu items
- `SearchBar` - Real-time search input using useState
- `CategoryFilter` - Horizontal category chips with active state tracking
- `ListingCard` - Reusable property card (photo, title, price, rating)
- `ListingsGrid` - Responsive grid for featured listings

### Catalog Page Components
- `Navbar` - Navigation bar (reused)
- `SortDropdown` - Price sorting with ascending/descending options
- `ListingCard` - Reused component from Home page
- `ListingsGrid` - Responsive grid of search results
- `MapPlaceholder` - Gray map area for desktop/mobile layouts

### Room Detail Page Components
- `Navbar` - Navigation bar (reused)
- `PhotoGallery` - Image carousel with Previous/Next buttons
- `ListingHeader` - Title, rating, review count, location
- `HostInfo` - Host avatar, name, years hosting
- `AmenitiesList` - Grid of amenity icons and labels
- `BookingCard` - Price, guest counter with limits, CTA button
- `BackButton` - Navigation to Catalog page

## Technical Requirements

**Stack & Tools**:
- Next.js 16 with App Router
- React (functional components defined with `const`)
- TypeScript with interfaces in `/types` directory
- Tailwind CSS for styling (no inline style objects)
- Next.js Link for all internal navigation

**Code Standards**:
- Individual component files inside `/components` directory
- TypeScript interfaces in `/types` directory
- Functional components defined with `const` keyword
- Maximum ~80 lines of JSX and logic per component
- No inline style objects
- No pre-built UI component libraries

**State Management**:
- useState for real-time search filtering, category tracking, price sorting, guest counters, and image navigation
- useEffect with setTimeout for simulated data loading
- Visible loading states on all data-loading pages

**Responsive Design**:
- Mobile-first design at 375px viewport
- Desktop adjustments at 768px and above
- Proper scaling and layout changes between breakpoints

## Screenshot-Derived Home Page Component Specifications

**Visual Analysis Source**: The following component specifications were derived from an Airbnb Home page screenshot captured at a 375px mobile viewport, analyzed using vision-capable AI assistance.

### Differences Between Screenshot and Assignment Requirements

The Airbnb screenshot displays several features that differ from this assignment's scope:

1. **Listing Layout**: Airbnb uses horizontal listing carousels (scrollable rows). Our assignment requires a single-column responsive grid that displays all listings.
2. **Pricing Display**: Airbnb displays total pricing for multi-night stays. Our assignment requires price per night.
3. **Navigation**: Airbnb features a bottom navigation bar. Our assignment requires a top navbar with logo, search input, and user menu icons.
4. **Additional Features**: Airbnb includes wishlists, experiences sections, and promotional content. These are outside our assignment scope.

**Assignment Prioritization**: Component specifications below prioritize the assignment requirements while using the screenshot's visual styling and layout observations as design guidance.

---

### 1. Navbar Component

**Single Responsibility**: Display top navigation bar with logo and user menu icons.

**TypeScript Props Interface**:
```typescript
interface NavbarProps {
  logoText?: string;
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned at top of page
- Horizontal layout: logo/text on left, user menu icon on right
- Background: Clean white
- Padding: ~24px horizontal, ~12px vertical (consistent with content padding)
- Subtle visual separation from content below
- Height: ~60-64px (accommodates both text and icons)

**Layout Relationship**:
- Parent container for page; sits above SearchBar and all page content
- Full viewport width on mobile (375px)
- Remains consistent across all pages (Navbar reused)

**State & Interactions**:
- No internal state required
- Receives optional logoText prop for branding

---

### 2. SearchBar Component

**Single Responsibility**: Provide real-time search input for filtering listings by keyword.

**TypeScript Props Interface**:
```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned directly below Navbar
- Full width with ~24px horizontal padding (consistent content margin)
- Height: ~44-48px (touch-friendly, rounded pill shape)
- Background: White with subtle border and soft shadow
- Magnifying glass icon on left side of input
- Centered text placeholder (e.g., "Search destinations...")
- Input text color: Dark (primary text)
- Placeholder text color: Muted gray (secondary text)
- Border radius: ~24px (pill-shaped)
- Light shadow for visual depth

**Layout Relationship**:
- Sits below Navbar
- Above CategoryFilter
- Parent: Home page layout
- Spans full content width (minus 24px padding)

**State & Interactions**:
- Controlled component: receives `value` and `onChange` from parent
- Parent (Home page) maintains search state using `useState`
- Real-time filtering: triggers parent's search filtering logic on every keystroke

---

### 3. CategoryFilter Component

**Single Responsibility**: Display horizontal scrollable category filter pills with active state.

**TypeScript Props Interface**:
```typescript
interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

interface Category {
  id: string;
  label: string;
  icon?: string; // emoji or icon placeholder
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Horizontal scrollable container below SearchBar
- Padding: ~24px horizontal, ~12px vertical (consistent content margin)
- Multiple category pills displayed in a row
- Each pill: rounded, pill-shaped (border-radius: ~20px)
- Inactive pill background: Light (white or very light gray with border)
- Inactive pill border: Subtle, light gray
- Active pill background: Dark (black or dark gray)
- Inactive pill text: Dark (primary text)
- Active pill text: White
- Each pill: ~60-80px width, ~32-36px height
- Gap between pills: ~8px
- Overflow: Horizontal scroll on mobile if needed
- Icons displayed above or inside text labels

**Example Categories** (observed in screenshot):
- Beach, Mountain, City, Countryside, Lake, Desert, Cabin, etc.

**Layout Relationship**:
- Sits below SearchBar
- Above ListingsGrid
- Horizontally scrollable container within consistent content margin

**State & Interactions**:
- Active category state maintained in parent (Home page) using `useState`
- Clicking a pill calls `onCategoryChange` callback
- Parent filters listings based on active category
- Visual feedback: active pill visually distinguished (dark background, white text)

---

### 4. ListingCard Component

**Single Responsibility**: Display a single property listing with photo, title, price, and rating in a reusable card format.

**TypeScript Props Interface**:
```typescript
interface ListingCardProps {
  id: string;
  image: string; // image URL or placeholder
  title: string;
  pricePerNight: number;
  rating: number; // e.g., 4.8
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Full width card with rounded corners (border-radius: ~12px)
- Margin: ~8px vertical (consistent spacing between cards)
- Padding: ~24px horizontal (consistent with content margin)
- Background: White
- Photo section:
  - Full width
  - Height: ~180-200px
  - Rounded corners (border-radius: ~12px)
  - Photo placeholder: Light gray background (#E5E7EB or #F3F4F6)
- Content section below photo:
  - Title: Dark (primary text), font-weight: 600, font-size: ~15-16px
  - Single or two lines max
  - Price and rating on same line:
    - Price: "€XX per night" format
    - Price amount: Dark text, font-weight: 700, font-size: ~14-15px
    - Per night: Muted gray text, font-size: ~12px
    - Star icon: ⭐ or similar
    - Rating number: Dark text, font-weight: 600, font-size: ~14px
    - Format: "⭐ 4.8" on right side

**Layout Relationship**:
- Child of ListingsGrid
- Reused across Home and Catalog pages
- Wrapped in responsive grid container

**State & Interactions**:
- No internal state; receives all data via props
- Clickable: navigates to Room Detail page via Next.js Link
- No review count displayed on card

---

### 5. ListingsGrid Component

**Single Responsibility**: Display responsive grid of ListingCard components with appropriate column layout.

**TypeScript Props Interface**:
```typescript
interface ListingsGridProps {
  listings: Listing[];
  isLoading: boolean;
}

interface Listing {
  id: string;
  image: string;
  title: string;
  pricePerNight: number;
  rating: number;
}
```

**Visual Characteristics** (375px mobile to desktop):
- **Mobile (375px)**: Single column layout
  - Consistent ~24px horizontal padding (overall consistent content margin)
  - Card width: 100% of content area
  - Cards displayed vertically stacked
- **Desktop (768px+)**: Multiple columns (2-4 columns depending on screen width)
  - Gap between columns and rows: ~12-16px
  - Consistent horizontal padding: ~24px or more
  - Responsive column count: 2 at 768px, 3 at 1024px, 4 at 1280px+ (adjustable)

**Layout Relationship**:
- Parent: Home page (or Catalog page, as this component is reused)
- Children: Multiple ListingCard components
- Sits below CategoryFilter (on Home page)

**State & Interactions**:
- No internal state; receives listings and loading state from parent
- Loading state: display loading indicator (skeleton cards or spinner)
- Display all filtered listings passed via props

---

## Home Page Data & State Management

**Data Structure** (Simulated):
```typescript
interface Listing {
  id: string;
  image: string;
  title: string;
  pricePerNight: number;
  rating: number;
}

interface Category {
  id: string;
  label: string;
  icon?: string;
}
```

**useState Usage**:
1. `searchQuery`: string - tracks real-time search input
   - Updated by SearchBar onChange
   - Filters listings in real-time by title or location
2. `activeCategory`: string - tracks currently selected category
   - Updated by CategoryFilter onChange
   - Filters listings by selected category
3. `isLoading`: boolean - tracks initial data load state
   - Set to true on mount, false after setTimeout completes
   - Controls visibility of loading indicator

**useEffect Usage**:
- **Data Loading**: 
  - Runs on component mount (empty dependency array `[]`)
  - Sets `isLoading` to true immediately
  - Uses setTimeout (1000-2000ms) to simulate API delay
  - Loads simulated listing data with varied properties
  - Sets `isLoading` to false
  - Simulated data: 8-12 listings with realistic titles, prices (€50-300/night), and ratings (4.0-5.0)

**Filtering Logic**:
- Listings filtered by `searchQuery`: match title or location keywords (case-insensitive)
- Listings filtered by `activeCategory`: only display listings matching selected category
- Both filters applied simultaneously (AND logic)
- Filtered results passed to ListingsGrid component

**Visual Loading State**:
- While `isLoading` is true:
  - Display loading indicator (spinner, skeleton cards, or loading message)
  - Show "Loading accommodations..." or similar message
  - Placeholder cards with same visual structure as ListingCard (rounded corners, gray backgrounds)

---

## Home Page Layout Flow (375px Mobile)

```
┌───────────────────────────────────┐
│          Navbar                   │  <- Logo + user icon, top bar
├───────────────────────────────────┤
│          SearchBar                │  <- Rounded pill, magnifying glass, text
│    🔍 Search destinations...      │
├───────────────────────────────────┤
│      CategoryFilter               │  <- Horizontal scrollable pills
│  [Beach][Mountain][City]...       │
├───────────────────────────────────┤
│      ListingsGrid                 │  <- Single column on mobile
│    ┌─────────────────────────┐    │
│    │  [Photo]                │    │
│    │  Cozy Apartment         │    │
│    │  €85/night  ⭐ 4.8      │    │
│    └─────────────────────────┘    │
│    ┌─────────────────────────┐    │
│    │  [Photo]                │    │
│    │  Beach House            │    │
│    │  €120/night  ⭐ 4.9     │    │
│    └─────────────────────────┘    │
│          ...more cards...         │
└───────────────────────────────────┘
```

---

## Visual Design Principles (From Screenshot Analysis)

- Clean, minimal white background
- Consistent ~24px horizontal content padding
- Bold, dark primary text for titles and prices
- Muted gray secondary text for descriptions and secondary info
- Soft shadows for card depth and hierarchy
- Rounded corners throughout (pills, cards, photos)
- Clear visual distinction between active and inactive states
- Generous spacing between visual elements for clarity

---

## Screenshot-Derived Catalog Page Component Specifications

**Visual Analysis Source**: The following component specifications were derived from an Airbnb Catalog page screenshot captured at a 375px mobile viewport, analyzed using vision-capable AI assistance.

**Screenshot Observations vs. Assignment Requirements**:
- Screenshot features interactive maps with price markers; assignment requires a simple gray placeholder
- Screenshot uses horizontal carousel of listings; assignment requires single-column responsive grid
- Screenshot displays filter chips for amenities; assignment specifies price sorting only
- Screenshot layout differs from assignment's map placement (right on desktop, below on mobile)

**Assignment Prioritization**: Component specifications below prioritize the assignment requirements while using the screenshot's visual styling observations as design guidance.

---

### 1. ResultsHeader Component

**Single Responsibility**: Display the count of available results and provide access to sorting controls.

**TypeScript Props Interface**:
```typescript
interface ResultsHeaderProps {
  count: number;
  sortOrder: 'asc' | 'desc';
  onSortChange: (order: 'asc' | 'desc') => void;
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned at top of results section, below Navbar
- Background: White
- Padding: ~24px horizontal, ~12px vertical (consistent content margin)
- Results count: "X results available" or similar text
- Results text: Dark (primary text), font-weight: 600, font-size: ~16px
- SortDropdown component positioned inline or stacked below
- Subtle border or separator at bottom

**Layout Relationship**:
- Sits at top of Catalog page content
- Above ListingsGrid
- SortDropdown integrated or positioned below
- Parent: Catalog page layout

**State & Interactions**:
- Receives count from parent (filtered results count)
- Receives sortOrder state from parent
- Displays current sort state
- Passes sort changes to parent via onSortChange callback

---

### 2. SortDropdown Component

**Single Responsibility**: Provide ascending/descending price sorting control with state management.

**TypeScript Props Interface**:
```typescript
interface SortDropdownProps {
  sortOrder: 'asc' | 'desc';
  onSortChange: (order: 'asc' | 'desc') => void;
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Rounded pill-shaped button/dropdown (border-radius: ~20px)
- Background: White with subtle border
- Inactive state border: Light gray
- Padding: ~8px horizontal, ~6px vertical
- Text: Dark (primary text), font-size: ~13-14px
- Display text: "Price: Low to High" or "Price: High to Low"
- Icon: Chevron or arrow indicating dropdown state
- Hover/active state: Slightly darker background or bold text
- Positioned inline with or below results count

**Layout Relationship**:
- Part of ResultsHeader component or positioned adjacent to results count
- Spans full width or partial width depending on layout
- Triggers dropdown menu on click (simple toggle, not full dropdown component)

**State & Interactions**:
- Receives current `sortOrder` state ('asc' or 'desc') from parent
- Click toggles between 'asc' and 'desc' (or displays menu options)
- Two sorting options only:
  - Ascending: €XX/night (low to high)
  - Descending: €XX/night (high to low)
- Calls `onSortChange` callback with new sort order
- Parent re-sorts listings and re-renders ListingsGrid
- Visual feedback: selected option highlighted or bold

---

### 3. ListingCard Component (Reused from Home Page)

**Single Responsibility**: Display a single property listing with consistent formatting across Home and Catalog pages.

**TypeScript Props Interface** (same as Home page):
```typescript
interface ListingCardProps {
  id: string;
  image: string; // image URL or placeholder
  title: string;
  pricePerNight: number;
  rating: number; // e.g., 4.8
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Full width card with rounded corners (border-radius: ~12px)
- Margin: ~8px vertical, consistent spacing between cards
- Padding: ~24px horizontal (consistent with content margin)
- Background: White
- Photo section:
  - Full width with rounded corners (border-radius: ~12px)
  - Height: ~180-200px
  - Photo placeholder: Light gray background
- Content section below photo:
  - Title: Dark text, font-weight: 600, font-size: ~15-16px
  - Price and rating on same line:
    - Price amount: Dark text, font-weight: 700, font-size: ~14-15px
    - Per night text: Muted gray, font-size: ~12px
    - Star icon and rating: "⭐ 4.8" format, right-aligned
- Subtle gray border around card (optional)

**Layout Relationship**:
- Child of ListingsGrid component
- Identical to Home page ListingCard (component reused)
- Wrapped in responsive grid container

**State & Interactions**:
- No internal state; receives all data via props
- Clickable: navigates to `/rooms/[id]` via Next.js Link
- Displays reordered listings based on parent's sort state

---

### 4. ListingsGrid Component (Reused from Home Page)

**Single Responsibility**: Display responsive grid of ListingCard components, maintaining consistent layout across pages.

**TypeScript Props Interface** (same as Home page):
```typescript
interface ListingsGridProps {
  listings: Listing[];
  isLoading: boolean;
}

interface Listing {
  id: string;
  image: string;
  title: string;
  pricePerNight: number;
  rating: number;
}
```

**Visual Characteristics** (375px mobile to desktop):
- **Mobile (375px)**: Single column layout
  - Consistent ~24px horizontal padding
  - Card width: 100% of content area
  - Cards displayed vertically stacked
- **Desktop (768px+)**: Multiple columns (2-4 depending on screen width)
  - Gap between columns and rows: ~12-16px
  - Consistent horizontal padding: ~24px or more
  - Responsive column count: 2 at 768px, 3 at 1024px, 4 at 1280px+

**Layout Relationship**:
- Parent: Catalog page layout (positioned left column on desktop)
- Children: Multiple ListingCard components
- Sits below ResultsHeader
- Adjacent to MapPlaceholder on desktop (768px+)
- Above MapPlaceholder on mobile (375px)

**State & Interactions**:
- No internal state; receives listings and loading state from parent
- Listings passed pre-sorted by parent (based on sortOrder)
- Loading state: display skeleton cards or spinner
- Display all filtered and sorted listings

---

### 5. MapPlaceholder Component

**Single Responsibility**: Display a simple, non-interactive map placeholder area.

**TypeScript Props Interface**:
```typescript
interface MapPlaceholderProps {
  // No props required
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Simple rectangular container with gray background (#D1D5DB or #E5E7EB)
- Rounded corners (border-radius: ~12px)
- Centered text: "Map"
- Text: Muted gray or dark gray, font-size: ~14-16px, font-weight: 500
- Aspect ratio/dimensions:
  - **Mobile (375px)**: 
    - Below ListingsGrid
    - Full width with ~24px horizontal padding
    - Height: ~200-250px (approximate map height)
  - **Desktop (768px+)**:
    - To the right of ListingsGrid
    - Width: ~30-40% of viewport
    - Height: matches ListingsGrid content height or viewport
    - Sticky position (optional, remains visible while scrolling)
- Subtle border: 1px light gray
- No interactive features or controls

**Layout Relationship**:
- Sibling to ListingsGrid
- **Mobile**: Below ListingsGrid with top margin/padding
- **Desktop**: Adjacent to right of ListingsGrid in a flex or grid container
- Parent: Catalog page layout (two-column responsive layout on desktop)

**State & Interactions**:
- No internal state
- No interactivity (purely visual placeholder)
- Responsive positioning only (no resize, zoom, or interaction)

---

## Catalog Page Data & State Management

**Data Structure** (Simulated):
```typescript
interface Listing {
  id: string;
  image: string;
  title: string;
  pricePerNight: number;
  rating: number;
}
```

**useState Usage**:
1. `sortOrder`: 'asc' | 'desc' - tracks price sort direction
   - Updated by SortDropdown onChange
   - Affects the order listings are displayed in ListingsGrid
   - Default: 'asc' (low to high)
2. `isLoading`: boolean - tracks initial data load state
   - Set to true on mount, false after setTimeout completes
   - Controls visibility of loading indicator
3. `listings`: Listing[] - filtered and sorted results
   - Loaded from simulated data
   - Re-ordered based on sortOrder state

**useEffect Usage**:
- **Data Loading**:
  - Runs on component mount (empty dependency array `[]`)
  - Sets `isLoading` to true immediately
  - Uses setTimeout (1000-2000ms) to simulate API delay
  - Loads simulated catalog listing data (12-20 listings with varied properties)
  - Sets `isLoading` to false
- **Sort Effect** (optional):
  - Triggers on sortOrder change
  - Re-sorts listings array based on price (ascending or descending)
  - Updates displayed ListingsGrid

**Sorting Logic**:
- Ascending ('asc'): Sort by pricePerNight low to high (€50 → €300)
- Descending ('desc'): Sort by pricePerNight high to low (€300 → €50)
- Listings re-sorted and passed to ListingsGrid component

**Visual Loading State**:
- While `isLoading` is true:
  - Display loading indicator (spinner, skeleton cards, or message)
  - Show "Loading listings..." or similar message
  - Placeholder cards with rounded corners and gray backgrounds

---

## Catalog Page Layout Flow (375px Mobile to Desktop)

**Mobile (375px)**:
```
┌───────────────────────────────────┐
│          Navbar                   │
├───────────────────────────────────┤
│      ResultsHeader                │
│  "12 results available"           │
│  [Price: Low to High ▼]           │
├───────────────────────────────────┤
│      ListingsGrid                 │
│    ┌─────────────────────────┐    │
│    │  [Photo]                │    │
│    │  Cozy Apartment         │    │
│    │  €85/night  ⭐ 4.8      │    │
│    └─────────────────────────┘    │
│    ┌─────────────────────────┐    │
│    │  [Photo]                │    │
│    │  Beach House            │    │
│    │  €120/night  ⭐ 4.9     │    │
│    └─────────────────────────┘    │
│          ...more cards...         │
├───────────────────────────────────┤
│      MapPlaceholder               │
│           Map                     │
│                                   │
└───────────────────────────────────┘
```

**Desktop (768px+)**:
```
┌────────────────────────────────────────────────────────────┐
│                      Navbar                                │
├─────────────────────────────────┬──────────────────────────┤
│    ResultsHeader                │                          │
│  "12 results available"         │                          │
│  [Price: Low to High ▼]         │   MapPlaceholder        │
├─────────────────────────────────┤       (sticky)           │
│      ListingsGrid               │                          │
│  (2-4 columns)                  │                          │
│  ┌────────┬────────┐            │                          │
│  │ Card 1 │ Card 2 │            │                          │
│  ├────────┼────────┤            │                          │
│  │ Card 3 │ Card 4 │            │                          │
│  └────────┴────────┘            │                          │
│    ...more cards...             │                          │
│                                 │                          │
└─────────────────────────────────┴──────────────────────────┘
```

---

## Screenshot-Derived Room Detail Page Component Specifications

**Visual Analysis Source**: The following component specifications were derived from Airbnb Room Detail page screenshots captured at a 375px mobile viewport, analyzed using vision-capable AI assistance.

**Screenshot Observations vs. Assignment Requirements**:
- Screenshot features interactive maps showing location; assignment requires no map display
- Screenshot displays full reviews section with individual guest reviews; assignment requires no reviews section
- Screenshot includes house rules and cancellation policies; assignment requires no policy sections
- Screenshot features messaging with host; assignment requires no messaging functionality
- Screenshot has wishlist/save button; assignment requires no wishlist feature
- Screenshot displays detailed amenities with more than labels; assignment requires icon + label grid only
- Screenshot shows date picker for booking; assignment requires no functional date picker
- Visual styling observations guide component design while assignment functionality remains primary

**Assignment Prioritization**: Component specifications below prioritize the assignment requirements while using the screenshot's visual styling observations as design guidance.

---

### 1. PhotoGallery Component

**Single Responsibility**: Display a carousel of property photos with navigation controls.

**TypeScript Props Interface**:
```typescript
interface PhotoGalleryProps {
  photos: string[]; // array of photo URLs or placeholders
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Large photo container at top of page
- Photo dimensions: Full width with rounded upper corners (border-radius: ~16px on top only)
- Photo height: ~280-320px (tall enough for prominent display)
- Photo background: Light gray placeholder (#E5E7EB or #F3F4F6)
- Photo counter displayed in bottom-right corner:
  - Format: "1 / 8" or similar
  - Text: White or light text with subtle dark background
  - Font-size: ~12-14px
  - Positioned ~12px from bottom-right corner
- Previous button (left side):
  - Arrow icon pointing left (← or similar)
  - Positioned on left edge, vertically centered
  - Touch target: ~44-48px minimum
  - Background: Semi-transparent or subtle (optional)
- Next button (right side):
  - Arrow icon pointing right (→ or similar)
  - Positioned on right edge, vertically centered
  - Touch target: ~44-48px minimum
  - Background: Semi-transparent or subtle (optional)
- Responsive on desktop (768px+): Same layout, may appear larger

**Layout Relationship**:
- Sits at top of Room Detail page, below Navbar
- Full width, spans entire content area
- Above ListingHeader
- Parent: Room Detail page layout

**State & Interactions**:
- Uses useState to track `currentPhotoIndex` (0-based)
- Displays photo from array: `photos[currentPhotoIndex]`
- Photo counter displays: `currentPhotoIndex + 1 / photos.length`
- Previous button:
  - Decrements index (if currentPhotoIndex > 0)
  - Wraps to last photo if at first photo (optional circular navigation)
  - Disabled state if no wrap behavior
- Next button:
  - Increments index (if currentPhotoIndex < photos.length - 1)
  - Wraps to first photo if at last photo (optional circular navigation)
  - Disabled state if no wrap behavior
- Keyboard navigation optional (arrow keys)

---

### 2. ListingHeader Component

**Single Responsibility**: Display core property information: title, rating, review count, and location.

**TypeScript Props Interface**:
```typescript
interface ListingHeaderProps {
  title: string;
  rating: number; // e.g., 4.8
  reviewCount: number; // e.g., 142
  location: string; // e.g., "Barcelona, Spain"
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned directly below PhotoGallery
- Padding: ~24px horizontal, ~16px vertical (consistent content margin)
- Background: White with subtle horizontal divider/border below
- Title section:
  - Text: Bold, dark, font-weight: 700, font-size: ~24-28px
  - Single line or wraps to 2-3 lines maximum
  - Margin-bottom: ~8-12px
- Rating and review count on same line:
  - Star icon: ⭐ or similar
  - Rating number: Dark text, font-weight: 600, font-size: ~15px
  - Review count: Muted gray text, font-size: ~13-14px
  - Format: "⭐ 4.8 (142 reviews)"
  - Margin-bottom: ~8-12px
- Location:
  - Text: Muted gray, font-size: ~13-14px
  - Preceded by location icon 📍 (optional)
  - Font-weight: 400

**Layout Relationship**:
- Sits below PhotoGallery
- Above HostInfo
- Full content width with ~24px horizontal padding
- Parent: Room Detail page layout

**State & Interactions**:
- No internal state; receives all data via props
- Display only (no interactivity)

---

### 3. HostInfo Component

**Single Responsibility**: Display host information: avatar, name, and years hosting.

**TypeScript Props Interface**:
```typescript
interface HostInfoProps {
  hostName: string;
  yearsHosting: number; // e.g., 5
  avatarUrl?: string; // optional avatar image
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned below ListingHeader
- Padding: ~24px horizontal, ~16px vertical
- Rounded card container (border-radius: ~12px)
- Background: White
- Subtle shadow for depth
- Horizontal layout:
  - Left: Avatar placeholder/image
  - Right: Host name and years hosting info
- Avatar section:
  - Circular avatar image or placeholder (diameter: ~56-64px)
  - Background if placeholder: Light gray (#E5E7EB)
  - Border: Optional subtle border (1px light gray)
  - Margin-right: ~12-16px
- Info section (right side):
  - Host name: Dark text, font-weight: 600, font-size: ~16px
  - Subtext: "Host · X years hosting" or "Hosting since 20XX"
  - Subtext color: Muted gray, font-size: ~13-14px
- Full width with flex layout

**Layout Relationship**:
- Sits below ListingHeader
- Above AmenitiesList
- Full content width with ~24px horizontal padding
- Parent: Room Detail page layout

**State & Interactions**:
- No internal state; receives all data via props
- Display only (no interactivity)
- Avatar URL optional; use placeholder if not provided

---

### 4. AmenitiesList Component

**Single Responsibility**: Display a grid of property amenities with icons and labels.

**TypeScript Props Interface**:
```typescript
interface AmenitiesListProps {
  amenities: Amenity[];
}

interface Amenity {
  id: string;
  icon: string; // emoji or icon placeholder
  label: string; // e.g., "WiFi", "Kitchen", "Air Conditioning"
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned below HostInfo
- Padding: ~24px horizontal, ~16px vertical
- Background: White with subtle border/divider above
- Section heading (optional): "Amenities" in bold, dark text
- Grid layout: 2 columns on mobile (375px), 3-4 columns on desktop (768px+)
- Amenity item spacing:
  - Row gap: ~12-16px
  - Column gap: ~12-16px
- Each amenity item (vertical stack):
  - Icon: Large, dark, centered (font-size: ~24-32px for emojis)
  - Label: Below icon, dark text, font-weight: 500, font-size: ~13-14px
  - Text alignment: Centered
  - Item padding: ~8-12px
  - Each item: ~80-120px width (responsive)
- Responsive behavior:
  - **Mobile (375px)**: 2 columns
  - **Desktop (768px+)**: 3-4 columns with consistent spacing

**Layout Relationship**:
- Sits below HostInfo
- Above BookingCard
- Full content width with ~24px horizontal padding
- Parent: Room Detail page layout

**State & Interactions**:
- No internal state; receives amenities array via props
- Display only (no interactivity)

---

### 5. BookingCard Component

**Single Responsibility**: Display price per night and guest counter with booking CTA.

**TypeScript Props Interface**:
```typescript
interface BookingCardProps {
  pricePerNight: number; // e.g., 120
  minGuests?: number; // default: 1
  maxGuests?: number; // default: 8
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned below AmenitiesList
- Padding: ~24px horizontal, ~16px vertical
- Background: White with subtle border/divider above
- Rounded container or card appearance (optional border-radius: ~12px)
- Pricing section:
  - Large price amount: Dark, bold, font-weight: 700, font-size: ~28-32px
  - Price format: "€120" or "$120"
  - Subtext: "per night", Muted gray, font-size: ~13-14px
  - Positioned on left or top
  - Margin-bottom: ~16px
- Guest counter section:
  - Label: "Guests" in dark text, font-weight: 600, font-size: ~14px
  - Horizontal counter layout:
    - Minus button: "−" or similar
    - Current count: Centered number, font-size: ~16px
    - Plus button: "+" or similar
  - Button size: ~40-44px square (touch-friendly)
  - Button background: Light gray or white with border
  - Button text: Dark, font-weight: 600
  - Guest display: "X guests" or just the number
  - Margin-bottom: ~16px
- CTA button:
  - Text: "Reserve" or "Book Now" in bold white text
  - Background: Dark pink, coral, or primary brand color
  - Border-radius: ~8px
  - Padding: ~12px vertical, ~16px horizontal
  - Font-weight: 700, font-size: ~16px
  - Full width on mobile
  - Touch target: ~48px minimum height
  - Hover/active state: Slightly darker background

**Layout Relationship**:
- Sits below AmenitiesList
- Above BackButton
- Full content width with ~24px horizontal padding
- Parent: Room Detail page layout

**State & Interactions**:
- Uses useState to track `guestCount`
- Default guest count: 1
- Minus button:
  - Decrements guestCount if > minGuests (default 1)
  - Disabled state if guestCount === minGuests
- Plus button:
  - Increments guestCount if < maxGuests (default 8)
  - Disabled state if guestCount === maxGuests
- CTA button:
  - Display only (no actual booking functionality)
  - May show visual feedback on click (optional)
- Display format: "X guest(s)" or similar

---

### 6. BackButton Component

**Single Responsibility**: Provide navigation back to the Catalog page.

**TypeScript Props Interface**:
```typescript
interface BackButtonProps {
  // No props required
}
```

**Visual Characteristics** (375px mobile - from screenshot):
- Positioned at bottom of Room Detail page
- Padding: ~24px horizontal, ~16px vertical
- Background: White
- Link/button styling:
  - Text: "← Back to Listings" or "Back to Results"
  - Text color: Dark or primary brand color
  - Font-size: ~14-16px
  - Font-weight: 500
  - Text-decoration: Underline (optional)
- Hover state: Slightly darker text or underline emphasis

**Layout Relationship**:
- Sits at bottom of Room Detail page
- Below BookingCard
- Full content width with ~24px horizontal padding
- Parent: Room Detail page layout

**State & Interactions**:
- No internal state
- Uses Next.js Link component
- Navigation: `href="/catalog"`
- Click action: Navigate back to Catalog page

---

## Room Detail Page Data-Loading & State Management

**Data Structure**:
```typescript
interface Room {
  id: string;
  title: string;
  rating: number;
  reviewCount: number;
  location: string;
  pricePerNight: number;
  hostName: string;
  yearsHosting: number;
  avatarUrl?: string;
  photos: string[]; // array of photo URLs or placeholders
  amenities: Amenity[];
}

interface Amenity {
  id: string;
  icon: string;
  label: string;
}
```

**URL & Dynamic Routing**:
- Route: `/rooms/[id]`
- Extract room ID from URL using Next.js dynamic routing: `useParams()` or `useRouter()`
- Read `params.id` from the URL
- Example: `/rooms/abc123` → `id = "abc123"`

**useState Usage**:
1. `currentPhotoIndex`: number - tracks current photo in PhotoGallery
   - Initial: 0 (first photo)
   - Updated by Previous/Next buttons in PhotoGallery
2. `guestCount`: number - tracks selected guest count in BookingCard
   - Initial: 1 (minimum)
   - Updated by Minus/Plus buttons in BookingCard
   - Constrained between minGuests and maxGuests
3. `isLoading`: boolean - tracks data load state
   - Initial: true on mount
   - Set to false after setTimeout completes
   - Controls display of loading indicator

**useEffect Usage**:
- **Data Loading on Mount**:
  - Runs on component mount (empty dependency array `[]`)
  - Runs when room ID changes (dependency: `[id]`)
  - Sets `isLoading` to true immediately
  - Uses setTimeout (1000-2000ms) to simulate API delay
  - Fetches simulated room data based on room ID
  - Populates state with:
    - Room title, rating, reviews, location
    - Price per night
    - Host name, years hosting, avatar
    - Photo array (8-12 simulated photos)
    - Amenities list (8-12 amenities)
  - Sets `isLoading` to false
  - Example simulated data:
    - Title: "Cozy Apartment in Barcelona"
    - Rating: 4.8, Reviews: 142
    - Location: "Barcelona, Spain"
    - Price: €120/night
    - Host: "Maria", 5 years hosting
    - 10 photos (placeholders)
    - 12 amenities (WiFi, Kitchen, AC, etc.)

**Visual Loading State**:
- While `isLoading` is true:
  - Display loading indicator (spinner, skeleton content, or message)
  - Show "Loading room details..." or similar message
  - Placeholder content:
    - Skeleton photo gallery
    - Skeleton title and header
    - Skeleton host info card
    - Skeleton amenities grid
    - Skeleton booking card
  - Full-page loading or section-by-section skeletons

---

## Room Detail Page Layout Flow (375px Mobile)

```
┌───────────────────────────────────┐
│          Navbar                   │
├───────────────────────────────────┤
│      PhotoGallery                 │
│    [Large Photo Area]             │
│      "1 / 10"                     │
│   ← Photo → Counter →             │
├───────────────────────────────────┤
│      ListingHeader                │
│  Cozy Apartment in Barcelona      │
│  ⭐ 4.8 (142 reviews)             │
│  📍 Barcelona, Spain              │
├───────────────────────────────────┤
│      HostInfo                     │
│  [Avatar]  Maria                  │
│            Hosting for 5 years    │
├───────────────────────────────────┤
│      AmenitiesList                │
│  [Icon] [Icon] [Icon]             │
│  WiFi   Kitchen  AC               │
│  [Icon] [Icon] [Icon]             │
│  Heating Washer Parking           │
│         ...more...                │
├───────────────────────────────────┤
│      BookingCard                  │
│  €120 per night                   │
│  Guests: − 1 +                    │
│  [Reserve Button (Full Width)]    │
├───────────────────────────────────┤
│      BackButton                   │
│  ← Back to Listings               │
└───────────────────────────────────┘
```

**Desktop (768px+)**:
```
┌────────────────────────────────────────────┐
│                  Navbar                    │
├────────────────────────────────────────────┤
│          PhotoGallery                      │
│        [Large Photo Area]                  │
│          "1 / 10" Counter                  │
│       ← Photo → Navigation →               │
├────────────────────────────────────────────┤
│  ListingHeader (Full Width)                │
│  Cozy Apartment in Barcelona               │
│  ⭐ 4.8 (142 reviews)  📍 Barcelona, Spain │
├────────────────────────────────────────────┤
│  HostInfo (Full Width)                     │
│  [Avatar]  Maria - Hosting for 5 years    │
├────────────────────────────────────────────┤
│  AmenitiesList (Full Width, 3-4 Columns)  │
│  [Icon]   [Icon]   [Icon]   [Icon]        │
│  WiFi     Kitchen  AC       Heating       │
│          ...more amenities...             │
├────────────────────────────────────────────┤
│  BookingCard (Full Width)                  │
│  €120 per night  |  Guests: − 1 +         │
│  [Reserve Button (Full Width)]            │
├────────────────────────────────────────────┤
│  BackButton (Full Width)                   │
│  ← Back to Listings                       │
└────────────────────────────────────────────┘
```

---

## Visual Design Principles (From Screenshot Analysis)

- Large, prominent photo display at top with rounded upper corners
- Photo counter indicator for navigation context
- Bold, centered property title for immediate attention
- Clear visual hierarchy: title → rating → location
- Rounded host info card with subtle shadow for section separation
- Icon + label grid for amenities (clear visual patterns)
- Consistent ~24px horizontal content padding throughout
- Large, prominent pricing display
- Rounded, branded CTA button (Reserve/Book Now)
- Muted gray text for secondary information
- White background with subtle section dividers
- Generous spacing between logical sections

---

## Notes

Screenshot-derived Room Detail page component specifications have been documented based on the assignment requirements, using visual observations from the actual Airbnb mobile screenshots as design guidance. The specifications prioritize assignment requirements over exact Airbnb feature parity, particularly in data display (no functional date picker, no reviews section, no messaging), navigation (simple back link vs. complex navigation), and interactions (guest counter only, no actual booking). Component specifications for all three pages are now complete. Focus is on implementing required functionality with clean, maintainable code that meets the technical standards outlined above.
