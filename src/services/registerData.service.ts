import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "register-data";

interface Header {
  headers: {
    user_id: number;
    username: string;
  };
}

let header: Header = {
  headers: {
    user_id: 0,
    username: "registers",
  },
};

try {
  const userData = localStorage.getItem("user");
  if (userData) {
    const obj = JSON.parse(userData);
    header.headers.user_id = obj.id;
    header.headers.username = obj.name;
  }
} catch (e) {
  console.error("Error parsing user data from localStorage", e);
}

class RegistersService {
  async findAll() {
    return await HttpClient.get(ApiService.url(ENTITY_NAME));
  }

  async getRegisterData(registerId: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/${registerId}`),
      header
    );
  }

  async deleteRegisterData(registerId: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${registerId}`),
      header
    );
  }

  async postRegisterData(id: string, payload: any) {
    return await HttpClient.post(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      { data: payload },
      header
    );
  }

  async putRegisterData(id: string, payload: any) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      { data: payload },
      header
    );
  }
}

export default new RegistersService();
