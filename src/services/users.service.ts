import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "users";

class UsersService {
  async findAll() {
    return await HttpClient.get(ApiService.url(ENTITY_NAME));
  }

  async findOne(id: string) {
    return await HttpClient.get(ApiService.url(`${ENTITY_NAME}/${id}`));
  }

  async create(payload: any) {
    return await HttpClient.post(ApiService.url(ENTITY_NAME), payload);
  }

  async update(id: string, payload: any) {
    return await HttpClient.put(ApiService.url(`${ENTITY_NAME}/${id}`), {
      roleIds: payload,
    });
  }

  async updateAllValues(id: string, payload: any) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      payload
    );
  }

  async deleteUser(id: string) {
    return await HttpClient.delete(ApiService.url(`${ENTITY_NAME}/${id}`));
  }

  async deleteRoleIds(id: string, userRoleId: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${id}/user-role/${userRoleId}`)
    );
  }

  async updatePassword(id: string, payload: any) {
    return await HttpClient.patch(
      ApiService.url(`${ENTITY_NAME}/${id}/password`),
      payload
    );
  }
}

export default new UsersService();
