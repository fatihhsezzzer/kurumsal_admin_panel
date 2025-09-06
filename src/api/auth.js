import api from "./axios";

export const login = async (Mail, Password) => {
  const response = await api.post("/User/login", {
    Mail,
    Password,
  });
  return response.data;
};
