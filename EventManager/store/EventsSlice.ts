import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_KEY = "g1kcJulvGOv0VeKGxnE5SGmxoukmZRJS"; 
export interface EventItem {
  id: string;
  name: string;
  images: { url: string };
  dates: { start: { localDate: string } };
  venue: {
    name: string;
    city: { name: string };
    country: { name: string };
    location: { latitude: string; longitude: string };
  };
  url: string;
}

interface SearchState {
  data: EventItem[];
  loading: boolean;
  error: string | null;
}

const initialState: SearchState = {
  data: [],
  loading: false,
  error: null,
};

//     const mockResponse = [
//   {
//     id: "1",
//     name: "Mock Concert",
//     images: [{ url: "https://example.com/mock-concert.jpg" }],
//     dates: { start: { localDate: "2025-09-01" } },
//     venue: {
//       name: "Mock Venue",
//       city: { name: "San Francisco" },
//       country: { name: "USA" },
//       location: { latitude: "37.7749", longitude: "-122.4194" },
//     },
//     url: "https://example.com/concert"
//   },
//   {
//     id: "2",
//     name: "Mock Festival",
//     images: [{ url: "https://example.com/mock-festival.jpg" }],
//     dates: { start: { localDate: "2025-09-05" } },
//     venue: {
//       name: "Mock Arena",
//       city: { name: "Los Angeles" },
//       country: { name: "USA" },
//       location: { latitude: "34.0522", longitude: "-118.2437" },
//     },
//     url: "https://example.com/festival"
//   },
//   {
//     id: "3",
//     name: "Mock Play",
//     images: [], // empty array for placeholder
//     dates: { start: { localDate: "2025-09-10" } },
//     venue: {
//       name: "Mock Theater",
//       city: { name: "New York" },
//       country: { name: "USA" },
//       location: { latitude: "40.7128", longitude: "-74.0060" },
//     },
//     url: "https://example.com/play"
//   }
// ];

export const fetchSearchEvents = createAsyncThunk<
  EventItem[],
  { searchText: string; city: string },
  { rejectValue: string }
>(
  "search/fetchEvents",
  async ({ searchText, city }, { rejectWithValue }) => {
    try {
  
     const response: any = await axios.get(
        `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${API_KEY}&keyword=${searchText}&city=${city}`
      );

      console.log("Fetched Events:", response.data);

      const rawEvents = response.data?._embedded?.events ?? [];

      const events: EventItem[] = rawEvents.map((e: any) => ({
        id: e.id,
        name: e.name,
        date: { start: { localDate: e.dates?.start?.localDate ?? "" } },
        image: {url : e.images?.[0]?.url ?? null },
        url: e.url,
        venue: {
          name: e._embedded?.venues?.[0]?.name ?? "",
          city :{
            name: e._embedded?.venues[0]?.city?.name ?? ""
          },
          country : {
            name: e._embedded?.venues[0]?.city?.country ?? ""
          },
          location: {
            latitude : e._embedded?.venues[0]?.location?.latitude ?? "",
            longitude :  e._embedded?.venues[0]?.location?.longitude ?? "",
          }
        }
      }));

      // return mockResponse;
      return events;
    } catch (error: any) {
      return rejectWithValue(error?.message || "Failed to fetch events");
    }
  }
);

export const searchSlice = createSlice({
  name: "searchEvents",
  initialState,
  reducers: {
    clearSearch: (state) => {
      state.data = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSearchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSearchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch events";
      });
  },
});

export const { clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
