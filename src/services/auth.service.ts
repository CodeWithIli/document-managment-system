import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import API from "./api.service";

interface UserLoginData {
  token: string;
  user: any;
}

class AuthService {
  component: any;

  constructor(component: any = null) {
    this.component = component;
  }

  /**
   * Get logged in user data from local storage
   * @return userLogin data
   */
  getLoggedInUser(): UserLoginData | null {
    try {
      const user = JSON.parse(window.localStorage.getItem("user") || "null");
      if (!user) return null;
      return user;
    } catch (e) {
      return null;
    }
  }

  /**
   * Set logged in user data to local storage
   * @param userLogin - data
   */
  setLoggedInUser(userLogin: UserLoginData): void {
    window.localStorage.setItem("user", JSON.stringify(userLogin));
  }

  /**
   * Update logged in user jwt
   * @param newToken - to save
   */
  updateJWT(newToken: string): void {
    const userLoginData = this.getLoggedInUser();
    if (userLoginData) {
      userLoginData.token = newToken;
      this.setLoggedInUser(userLoginData);
    }
  }

  /**
   * Update logged in user data
   * @param newUserData - to save
   */
  updateJWTUserData(newUserData: any): void {
    const userLoginData = this.getLoggedInUser();
    if (userLoginData) {
      userLoginData.user = newUserData;
      this.setLoggedInUser(userLoginData);
    }
  }

  /**
   * Try to login a user with given credentials
   * @param data object with "email" & "password" in it
   */
  login(data: Record<string, any>): Promise<AxiosResponse> {
    return axios.post(API.url("login"), data);
  }

  /** Check token expired */
  checkToken(configs?: AxiosRequestConfig): Promise<AxiosResponse> {
    return axios.get(API.url("check-token"), configs);
  }

  changePass(configs: Record<string, any>): Promise<AxiosResponse> {
    return axios.post(API.url("change-pass"), configs);
  }
}

export default new AuthService();
