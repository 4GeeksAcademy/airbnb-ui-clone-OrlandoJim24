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

## Notes

This document outlines the core specifications for the Airbnb UI Clone project. Screenshot-derived component specifications and visual design details will be documented later during the vision prompting workflow. Focus is on implementing required functionality with clean, maintainable code that meets the technical standards outlined above.
