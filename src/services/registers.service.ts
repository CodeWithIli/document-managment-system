import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "registers";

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

  async getRegister(registerId: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/${registerId}`),
      header
    );
  }

  async deleteRegister(registerId: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${registerId}`),
      header
    );
  }

  async postRegister(payload: any) {
    return await HttpClient.post(
      ApiService.url(`${ENTITY_NAME}/`),
      payload,
      header
    );
  }

  async putRegister(id: string, payload: any) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      payload,
      header
    );
  }

  async renameRegister(id: string, payload: string) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}/rename`),
      { name: payload },
      header
    );
  }
}

export default new RegistersService();
