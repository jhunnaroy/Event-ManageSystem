import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import eventService from "../../services/eventService.js";

// Initial State
const initialState = {
    events: [],
    selectedEvent: null,
    dashboard: null,

    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
};

// Get All Events
export const getAllEvents = createAsyncThunk(
    "events/getAll",
    async (_, thunkAPI) => {
        try {
            return await eventService.getAllEvents();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Get Single Event
export const getEvent = createAsyncThunk(
    "events/getOne",
    async (eventId, thunkAPI) => {
        try {
            return await eventService.getEvent(eventId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Create Event
export const createEvent = createAsyncThunk(
    "events/create",
    async (eventData, thunkAPI) => {
        try {
            return await eventService.createEvent(eventData);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Update Event
export const updateEvent = createAsyncThunk(
    "events/update",
    async ({ eventId, eventData }, thunkAPI) => {
        try {
            return await eventService.updateEvent(eventId, eventData);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Delete Event
export const deleteEvent = createAsyncThunk(
    "events/delete",
    async (eventId, thunkAPI) => {
        try {
            await eventService.deleteEvent(eventId);
            return eventId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Publish Event
export const publishEvent = createAsyncThunk(
    "events/publish",
    async (eventId, thunkAPI) => {
        try {
            return await eventService.publishEvent(eventId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Unpublish Event
export const unpublishEvent = createAsyncThunk(
    "events/unpublish",
    async (eventId, thunkAPI) => {
        try {
            return await eventService.unpublishEvent(eventId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Get Dashboard
export const getDashboard = createAsyncThunk(
    "events/dashboard",
    async (_, thunkAPI) => {
        try {
            return await eventService.getDashboard();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Event Slice
const eventSlice = createSlice({
    name: "events",
    initialState,

    reducers: {
        resetEventState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
        },

        clearSelectedEvent: (state) => {
            state.selectedEvent = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // Get All Events
            .addCase(getAllEvents.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })
            .addCase(getAllEvents.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.events =
                    action.payload.events || action.payload.data?.events || [];
            })
            .addCase(getAllEvents.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Get Single Event
            .addCase(getEvent.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })
            .addCase(getEvent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.selectedEvent =
                    action.payload.event || action.payload.data?.event || null;
            })
            .addCase(getEvent.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Create Event
            .addCase(createEvent.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.message = "";
            })
            .addCase(createEvent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;

                const event =
                    action.payload.event || action.payload.data?.event;

                if (event) {
                    state.events.unshift(event);
                }

                state.message = action.payload.message || "Event created successfully";
            })
            .addCase(createEvent.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Update Event
            .addCase(updateEvent.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })
            .addCase(updateEvent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;

                const updatedEvent =
                    action.payload.event || action.payload.data?.event;

                if (updatedEvent) {
                    const index = state.events.findIndex(
                        (event) => event._id === updatedEvent._id
                    );

                    if (index !== -1) {
                        state.events[index] = updatedEvent;
                    }

                    if (state.selectedEvent?._id === updatedEvent._id) {
                        state.selectedEvent = updatedEvent;
                    }
                }

                state.message = action.payload.message || "Event updated successfully";
            })
            .addCase(updateEvent.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Delete Event
            .addCase(deleteEvent.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })
            .addCase(deleteEvent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;

                state.events = state.events.filter(
                    (event) => event._id !== action.payload
                );

                if (state.selectedEvent?._id === action.payload) {
                    state.selectedEvent = null;
                }

                state.message = "Event deleted successfully";
            })
            .addCase(deleteEvent.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Publish Event
            .addCase(publishEvent.fulfilled, (state, action) => {
                const updatedEvent =
                    action.payload.event || action.payload.data?.event;

                if (updatedEvent) {
                    const index = state.events.findIndex(
                        (event) => event._id === updatedEvent._id
                    );

                    if (index !== -1) {
                        state.events[index] = updatedEvent;
                    }

                    if (state.selectedEvent?._id === updatedEvent._id) {
                        state.selectedEvent = updatedEvent;
                    }
                }
            })

            // Unpublish Event
            .addCase(unpublishEvent.fulfilled, (state, action) => {
                const updatedEvent =
                    action.payload.event || action.payload.data?.event;

                if (updatedEvent) {
                    const index = state.events.findIndex(
                        (event) => event._id === updatedEvent._id
                    );

                    if (index !== -1) {
                        state.events[index] = updatedEvent;
                    }

                    if (state.selectedEvent?._id === updatedEvent._id) {
                        state.selectedEvent = updatedEvent;
                    }
                }
            })

            // Get Dashboard
            .addCase(getDashboard.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })
            .addCase(getDashboard.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;

                state.dashboard =
                    action.payload.dashboard || action.payload.data?.dashboard || action.payload.data || null;
            })
            .addCase(getDashboard.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const {
    resetEventState,
    clearSelectedEvent,
} = eventSlice.actions;

export default eventSlice.reducer;