// src/utils/authHelper.js

export const getAccessToken = () => {
  return localStorage.getItem("accessToken") || localStorage.getItem("token");
};

export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/auth";
};
