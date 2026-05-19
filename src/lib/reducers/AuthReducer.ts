import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosClient from "../config/api-client.config";
import type { LoginResponseType, ILoggedInUser } from "../types/Auth.types";
import Cookies from "js-cookie";
import type { ICredentials } from "../../components/auth/LoginForm";

export const userLogin = createAsyncThunk("auth/userLogin", async (params: ICredentials) =>{
  const loginResponse = (await axiosClient.post(
    "/auth/login",
    params,
  )) as unknown as LoginResponseType;

  Cookies.set("_at_59", loginResponse.accessToken, {expires: 1,secure: true,sameSite: "lax"});
  Cookies.set("_rt_59", loginResponse.refreshToken, {expires: 1,secure: true,sameSite: "lax"});
  // return response
  const response = await axiosClient.get("/auth/me", {
    headers: {
      Authorization: "Bearer " + Cookies.get("_at_59"),
    },
  });
  return response as unknown as ILoggedInUser;
});


export const getLoggedInUser = createAsyncThunk("auth/getLoggedInUser", async() => {
  const response = await axiosClient.get("/auth/me", {
    headers: {
      "Authorization": "Bearer "+Cookies.get("_at_59")
    }
  })
  return response as unknown as ILoggedInUser
});


const AuthSlicer = createSlice({
  name: "auth",
  initialState: {
    loggedInUserDetail: null,
  },
  reducers: {
    setLoggedInUser: (state, action) => {
      // never create as async 
      console.log({state, action})
    }
  },
  extraReducers: (builder) => {
    builder.addCase(userLogin.fulfilled, (state, action) => {
      state.loggedInUserDetail = action.payload;
    });
    builder.addCase(userLogin.rejected, (state) => {
      state.loggedInUserDetail = null;
    })
    builder.addCase(getLoggedInUser.fulfilled, (state, action) => {
      state.loggedInUserDetail = action.payload
    })
    builder.addCase(getLoggedInUser.rejected, (state) => {
      state.loggedInUserDetail = null
    });
  }
});

// 
export const {setLoggedInUser} = AuthSlicer.actions
export default AuthSlicer.reducer