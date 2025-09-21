import { createStore } from "redux";
import { LOGIN_SUCCESS, LOGOUT, SET_COURSES } from "./actions";

const initialState = {
  token: localStorage.getItem("token") || null,
  user: JSON.parse(localStorage.getItem("user")) || null,
  courses: [],
};

function rootReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_SUCCESS:
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      return { ...state, token: action.payload.token, user: action.payload.user };
    case LOGOUT:
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return { ...state, token: null, user: null, courses: [] };
    case SET_COURSES:
      return { ...state, courses: action.payload };
    default:
      return state;
  }
}

export const store = createStore(rootReducer);
