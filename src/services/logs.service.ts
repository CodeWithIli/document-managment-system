import HttpClient from "../client/http-client";
import ApiService from "./api.service";

const ENTITY_NAME = "logs";

class LogsService {
  async findAll() {
    return await HttpClient.get(
      ApiService.url(`${ENTITY_NAME}?sortBy=id&sortOrder=DESC`)
    );
  }
}

export default new LogsService();
