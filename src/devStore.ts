import { configureStore } from "@reduxjs/toolkit";

// --- Mock Users ---
const mockUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "admin" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "user" },
];

// --- Mock Bookings ---
const mockBookings = [
  { id: 101, room: "room1", date: "2025-10-01", people: 3, userId: 1 },
  { id: 102, room: "room2", date: "2025-10-02", people: 6, userId: 2 },
];

// --- Reducers (must accept state + action) ---
const mockUserReducer = (
  state = { currentUser: mockUsers[0], users: mockUsers },
  action: any
) => state;

const mockBookingReducer = (
  state = { items: mockBookings, error: null },
  action: any
) => state;

const mockReportReducer = (state = {}, action: any) => state;

// --- Store ---
export const store = configureStore({
  reducer: {
    user: mockUserReducer,
    bookings: mockBookingReducer,
    report: mockReportReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
