# 📊 Report Module (Micro-Frontend)

## Overview

The Report Module is a standalone React + Redux Toolkit micro-frontend (MFE) responsible for reporting and analytics in the booking system.

It shows:

* **Bookings Report** → list of all bookings with user details.
* **User Statistics** → aggregated metrics (total bookings, average people per booking).

The module is designed to run:

* **Standalone** (with mock user + bookings state via `devStore.ts`)
* **Integrated into the Host** (consuming `userSlice` from the host and `bookingSlice` from the Booking MFE).

---

⚙️ Setup & Installation
-----------------------

### 1\. Clone the repository & switch to the host-app branch

* git clone https://github.com/Anushika-Ajith/report-App.git
* cd reporting-app
* git checkout report-app


## ⚙️ Architecture Decisions

### 1. Redux State Integration

* The Report MFE does not maintain its own source of truth.
* Instead, it consumes slices provided by host and booking MFE:
  * `userSlice` (host) → exposes `users[]` and `currentUser`.
  * `bookingSlice` (bookingApp) → exposes `bookings.items`.
* For standalone dev, `devStore.ts` injects mock reducers for user and bookings.

👉 This ensures single source of truth when integrated into host, but easy local dev.

### 2. Module Federation

**Host exposes:**
* `./userSlice` → global users + currentUser.

**BookingApp exposes:**
* `./bookingReducer` → bookings state.

**ReportApp does not expose reducers**, only UI (`./ReportPage`).

👉 Keeps store ownership in host, avoids state duplication.

### 3. Communication Design

* ReportApp does not dispatch mutations (no `dispatch(addBooking)` or `dispatch(addUser)`).
* It is **read-only**:
  * Reads `state.user.users` for user metadata.
  * Reads `state.bookings.items` for bookings.
  * Joins data client-side (`booking.userId` → `user.id`).
  * Aggregations (totals, averages) are computed in-memory with `useMemo`.

👉 Report stays decoupled from business logic, only visualizing.

### 4. Standalone Dev Mode

* `devStore.ts` seeds:
  * Mock users (Alice, Bob).
  * Mock bookings (rooms, dates, people, userId).
* Allows developing the module without host/bookingApp running.

