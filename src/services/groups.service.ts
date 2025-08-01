import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "groups";

interface Header {
  headers: {
    user_id: number;
    username: string;
  };
}

let header: Header = {
  headers: {
    user_id: 0,
    username: "Perdorues",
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

class GroupsService {
  async getGroupsTreeByGroupId() {
    return await HttpClient.get(ApiService.url(`${ENTITY_NAME}/tree`));
  }

  async createGroup(payload: any) {
    return await HttpClient.post(
      ApiService.url(`${ENTITY_NAME}`),
      payload,
      header
    );
  }
  async getGroupsTree(parentId: number = 0) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/tree?parent_id=${parentId}`),
      header
    );
  }

  async getGroups() {
    return await HttpClient.get(ApiService.url(`${ENTITY_NAME}`), header);
  }

  async getGroupById(id: string) {
    return await HttpClient.get(ApiService.url(`${ENTITY_NAME}/${id}`), header);
  }

  async getLocationsTree() {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/locations`),
      header
    );
  }

  async findAll(filterParam: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}?type=folder&qs=${filterParam}`),
      header
    );
  }

  async findAllTreeSelect() {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/locations-tree`),
      header
    );
  }

  async findWithApplicationId(id: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/applications/${id}?type=folder`),
      header
    );
  }

  async deleteGroup(id: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      header
    );
  }

  async renameGroup(id: string, payload: string) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      { title: payload },
      header
    );
  }

  async updateGroup(id: string, payload: any) {
    return await HttpClient.patch(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      payload,
      header
    );
  }

  async reorderGroup(id: string, payload: any) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}`),
      payload,
      header
    );
  }

  async filesInGroup(id: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/${id}/with-documents`),
      header
    );
  }

  async ocr(groupId: string, fileName: string, payload: any) {
    return await HttpClient.post(
      ApiService.url(`${ENTITY_NAME}/${groupId}/files-by-name/${fileName}/`),
      payload,
      header
    );
  }

  async countTypes(type: string, parentId: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/count?type=${type}&parentId=${parentId}`),
      header
    );
  }

  async deleteFolderDetails(id: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/details/${id}`),
      header
    );
  }
}

export default new GroupsService();
