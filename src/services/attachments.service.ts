import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "attachments";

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

class AttachmentService {
  async deleteAttachments(id: string) {
    return await HttpClient.delete(
      ApiService.url(`${ENTITY_NAME}/${id}/with-documents`),
      header
    );
  }
}

export default new AttachmentService();
