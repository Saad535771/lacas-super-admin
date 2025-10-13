import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// ✅ Helper: Get token from localStorage
const getAuthToken = () => localStorage.getItem("token");

// ✅ Fetch Pending Tutors
export const fetchPendingTutors = createAsyncThunk(
  "tutors/fetchPending",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      const response = await axios.get(`${API_BASE_URL}auth/admin/pending-tutors`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = response.data;

      // ✅ Ensure we have tutors array
      if (data && Array.isArray(data.tutors)) {
        // Normalize tutor data for UI
        const normalizedTutors = data.tutors.map((t) => ({
          id: t._id,
          name: `${t.firstName} ${t.lastName}`,
          email: t.email,
          firstName: t.firstName,
          lastName: t.lastName,
          role:t.role,
           createdAt: t.createdAt,
          phoneNumber: t.phoneNumber || "N/A",
          image: t.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          status: t.status,
        }));
        return normalizedTutors;
      }

      return [];
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
// ✅ Approve Tutor
export const approveTutor = createAsyncThunk(
  "tutors/approveTutor",
  async (tutorId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_BASE_URL}auth/admin/approve-tutor`,
        {
          tutorId,
          approved: true,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return { tutorId, data: response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Reject Tutor
export const rejectTutor = createAsyncThunk(
  "tutors/rejectTutor",
  async (tutorId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_BASE_URL}auth/admin/approve-tutor`,
        {
          tutorId,
          approved: false, // ✅ Explicitly send false
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return { tutorId, data: response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


// ✅ Slice
const pendingTutorsSlice = createSlice({
  name: "pendingTutors",
  initialState: {
    tutors: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Tutors
      .addCase(fetchPendingTutors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingTutors.fulfilled, (state, action) => {
        state.loading = false;
        state.tutors = action.payload;
      })
      .addCase(fetchPendingTutors.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to load pending tutors";
      })

      // Approve Tutor
      .addCase(approveTutor.fulfilled, (state, action) => {
        state.tutors = state.tutors.filter(
          (tutor) => tutor.id !== action.payload.tutorId
        );
      })

      // Reject Tutor
      .addCase(rejectTutor.fulfilled, (state, action) => {
        state.tutors = state.tutors.filter(
          (tutor) => tutor.id !== action.payload.tutorId
        );
      });
  },
});
export default pendingTutorsSlice.reducer;
