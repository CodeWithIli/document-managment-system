import HttpClient from "../client/http-client";
import ApiService from "./api.service";
const ENTITY_NAME = "roles";

class RoleService {
  async findAll() {
    return await HttpClient.get(ApiService.url(ENTITY_NAME));
  }

  async create(payload: any) {
    return await HttpClient.post(ApiService.url(ENTITY_NAME), { payload });
  }

  async update(id: string, payload: any) {
    return await HttpClient.put(ApiService.url(`${ENTITY_NAME}/${id}`), {
      permissions: payload,
    });
  }

  async deleteRole(id: string) {
    return await HttpClient.delete(ApiService.url(`${ENTITY_NAME}/${id}`));
  }
}

export default new RoleService();
