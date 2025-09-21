export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGOUT = "LOGOUT";
export const SET_COURSES = "SET_COURSES";

export const loginSuccess = (token,user) => ({
  type: LOGIN_SUCCESS,
  payload: {  token, user},
});

export const logout = () => ({
  type: LOGOUT,
});

export const setCourses = (courses) => ({
  type: SET_COURSES,
  payload: courses,
});
