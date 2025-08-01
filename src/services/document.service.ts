import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "documents";

interface Header {
  headers: {
    user_id: number,
    username: string,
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

class DocumentsService {
  async findAll() {
    return await HttpClient.get(ApiService.url(ENTITY_NAME));
  }

  async getDocument(documentId: string) {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}/${documentId}`),
      header
    );
  }

  async deleteDocument(documentId: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${documentId}`),
      header
    );
  }

  async renameDocument(id: string, payload: string) {
    return await HttpClient.put(
      ApiService.url(`${ENTITY_NAME}/${id}/rename`),
      { name: payload },
      header
    );
  }
}

export default new DocumentsService();
