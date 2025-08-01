import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "models";

interface Header {
  headers: {
    user_id: number;
    username: string;
  };
}

let header: Header = {
  headers: {
    user_id: 0,
    username: "models",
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

class RegistersModelsService {
  async findAll() {
    return await HttpClient.get(ApiService.url(ENTITY_NAME));
  }

  async getRegisterModel(registerId: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/${registerId}`),
      header
    );
  }

  async deleteRegisterModel(registerId: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${registerId}`),
      header
    );
  }

  async postRegisterModel(payload: any) {
    return await HttpClient.post(
      ApiService.url(`${ENTITY_NAME}/`),
      payload,
      header
    );
  }

  async putRegisterModel(id: string, payload: any) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      payload,
      header
    );
  }

  async renameRegisterModel(id: string, payload: string) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}/rename`),
      { name: payload },
      header
    );
  }
}

export default new RegistersModelsService();
