import { userInfoInterface } from "@/util/typeFile";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface userInfoState {
  value: userInfoInterface;
}

const intialState: userInfoState = {
  value: {
    id: "",
    name: "",
    email: "",
    createdAt: "",
    countryCode: "",
    mobile: "",
    profilePicture: "",
    lastName: "",
    isVerified: false,
  },
};

export const userInfoSlice = createSlice({
  name: "userInfo",
  initialState: intialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<userInfoInterface>) => {
      state.value = action.payload;
    },
  },
});

export const { setUserInfo } = userInfoSlice.actions;
export default userInfoSlice.reducer;
