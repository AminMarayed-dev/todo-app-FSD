import { axiosInstance, endpoints } from "../../../shared/api/axios";

export async function getTodos() {
  const response = await axiosInstance.get(endpoints.todos);
  return response.data;
}
