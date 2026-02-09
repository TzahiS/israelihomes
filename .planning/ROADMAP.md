# Roadmap: IsraelHomeExchange

## Overview

This roadmap guides the development of a bilingual (Hebrew/English) web platform enabling Israelis in London to exchange homes, provide pet care for accommodation, or rent short-term, using an interactive map and verified community trust. Phases deliver foundational identity, listing, discovery, communication, and media systems in sequence to launch an MVP within three months.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: User Authentication & Profiles** - Enable users to create verified profiles and log in securely ✓
- [ ] **Phase 2: Listing Creation System** - Allow users to create detailed home listings with availability and exchange options
- [ ] **Phase 3: Map-Based Discovery Interface** - Build interactive map with filtering to discover listings based on location and dates
- [ ] **Phase 4: Bilingual Interface & Messaging** - Implement Hebrew/English language switching and communication system
- [ ] **Phase 5: Photo Gallery & Data Integrity** - Add photo gallery for listings and ensure data integrity

## Phase Details

### Phase 1: User Authentication & Profiles
**Goal**: Establish trust through email verification and secure authentication
**Depends on**: Nothing (first phase)
**Requirements**: HOME-08
**Success Criteria** (what must be TRUE):
  1. Users can sign up with email and password (email verification required)
  2. Users must verify email before logging in
  3. Users can log in and maintain session across sessions
  4. User profiles show verification status
**Plans**: 3 plans

Plans:
- [x] 01-01-PLAN.md — User registration with email verification ✓
- [x] 01-02-PLAN.md — Secure session management with JWT ✓
- [x] 01-03-PLAN.md — Verification badge display on user profiles ✓

### Phase 2: Listing Creation System
**Goal**: Enable users to create comprehensive home listings with exchange options
**Depends on**: Phase 1
**Requirements**: HOME-01, HOME-02, HOME-03, HOME-04
**Success Criteria** (what must be TRUE):
  1. Users can create a listing for their entire home in London
  2. Users can specify availability (single day, range, or month)
  3. Users can choose exchange type: pay-for-stay, pet-care-for-stay, or house-exchange (London<>Israel)
  4. Users can specify pet care details (dog, cat, other, special needs)
**Plans**: 4 plans

Plans:
- [ ] 02-01: Build listing form with home description and location
- [ ] 02-02: Implement date availability picker (single day, range, month)
- [ ] 02-03: Add exchange type selector with conditions
- [ ] 02-04: Add pet care details field with special needs dropdown

### Phase 3: Map-Based Discovery Interface
**Goal**: Create an intuitive way to discover homes based on location and availability
**Depends on**: Phase 2
**Requirements**: HOME-05, HOME-06
**Success Criteria** (what must be TRUE):
  1. All listings appear as markers on interactive map
  2. Users can filter by London neighborhood/postcode
  3. Users can filter by date range (single day, range, or month)
  4. Map loads quickly (<2s) even with 100+ listings
**Plans**: 4 plans

Plans:
- [ ] 03-01: Integrate interactive map with leaflet or Mapbox
- [ ] 03-02: Implement postcode/neighborhood filter dropdown
- [ ] 03-03: Add date range filter synced with listing availability
- [ ] 03-04: Optimize map rendering and marker clustering

### Phase 4: Bilingual Interface & Messaging
**Goal**: Provide seamless Hebrew/English experience and communication between users
**Depends on**: Phase 3
**Requirements**: HOME-07, HOME-10
**Success Criteria** (what must be TRUE):
  1. Users can toggle between Hebrew and English interfaces
  2. Language preference persists across sessions
  3. Users can send messages to each other through platform
  4. Messages are translated in real-time (Hebrew<>English)
**Plans**: 4 plans

Plans:
- [ ] 04-01: Implement language switcher with UI localization
- [ ] 04-02: Store user language preference in local storage
- [ ] 04-03: Build messaging interface with inbox
- [ ] 04-04: Integrate real-time translation for messages

### Phase 5: Photo Gallery & Data Integrity
**Goal**: Enhance listings with visual proof and ensure system reliability
**Depends on**: Phase 2
**Requirements**: HOME-09
**Success Criteria** (what must be TRUE):
  1. Users can upload photo gallery for their home listing
  2. Photos load quickly and resize appropriately
  3. File uploads are validated for security
  4. All data is stored with proper validation and backup
**Plans**: 4 plans

Plans:
- [ ] 05-01: Build photo upload component with drag and drop
- [ ] 05-02: Implement image compression and responsive sizing
- [ ] 05-03: Add server-side file type and size validation
- [ ] 05-04: Set up daily data backup and integrity check

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. User Authentication & Profiles | 3/3 | Complete | 2026-02-09 |
| 2. Listing Creation System | 0/4 | Not started | - |
| 3. Map-Based Discovery Interface | 0/4 | Not started | - |
| 4. Bilingual Interface & Messaging | 0/4 | Not started | - |
| 5. Photo Gallery & Data Integrity | 0/4 | Not started | - |