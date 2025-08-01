import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "applications";

interface Header {
  headers: {
    user_id: number;
    username: string;
    user: string;
  };
}

let header: Header = {
  headers: {
    user_id: 0,
    username: "Perdorues",
    user: "",
  },
};

const getHeaders = (): Header => {
  const userData = localStorage.getItem("user");
  if (userData) {
    const obj = JSON.parse(userData);
    header.headers.user = JSON.stringify(obj);
    header.headers.user_id = obj.id;
    header.headers.username = obj.name;
  }
  return header;
};

// ApplicationService class, keep in mind, used to extend BaseService

class ApplicationService {
  async findAll() {
    return await HttpClient.get(`${ENTITY_NAME}?sortBy=a.id&sortOrder=DESC`, {
      ...getHeaders(),
    });
  }

  async getApplication(applicationId: string) {
    return await HttpClient.get(`${ENTITY_NAME}/${applicationId}`, {
      ...getHeaders(),
    });
  }

  async putApplication(payload: any) {
    return await HttpClient.patch(`${ENTITY_NAME}/${payload.id}`, payload, {
      ...getHeaders(),
    });
  }

  async editApplication(applicationId: string, payload: any) {
    return await HttpClient.put(`${ENTITY_NAME}/${applicationId}`, payload, {
      ...getHeaders(),
    });
  }

  async attachFolder(applicationId: string, groupId: string) {
    return await HttpClient.post(
      `${ENTITY_NAME}/${applicationId}/folders/${groupId}`,
      {},
      { ...getHeaders() }
    );
  }

  async attachedFolder(applicationId: string) {
    return await HttpClient.get(`${ENTITY_NAME}/${applicationId}/folders/`, {
      ...getHeaders(),
    });
  }

  async getApplicationLegit(applicationId: string) {
    return await HttpClient.get(`${ENTITY_NAME}/${applicationId}/legit`, {
      ...getHeaders(),
    });
  }

  async updateApplicationLegit(applicationId: string, payload: any) {
    return await HttpClient.post(
      `${ENTITY_NAME}/${applicationId}/legit`,
      payload,
      { ...getHeaders() }
    );
  }

  async postApplication(payload: any) {
    return await HttpClient.post(
      `${process.env.REACT_APP_API_URL}/applications`,
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  }

  async deleteExtraDoc(applicationId: string, extraDocId: string) {
    return await HttpClient.delete(
      `${ENTITY_NAME}/${applicationId}/extra-documents/${extraDocId}`,
      { ...getHeaders() }
    );
  }
}

export default new ApplicationService();
