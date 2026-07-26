import { authApi, API_KEY } from "./api";
import profileService from "./profileService";

const TOKEN_KEY = "bw_token";
const REFRESH_TOKEN_KEY = "bw_refresh_token";
const USER_KEY = "bw_user";

const authService = {
  
  async signup(email, password, name) {
    try {
      const response = await authApi.post(`/accounts:signUp?key=${API_KEY}`, {
        email,
        password,
        returnSecureToken: true,
      });

      const data = response.data;

      await authApi.post(`/accounts:update?key=${API_KEY}`, {
        idToken: data.idToken,
        displayName: name,
        returnSecureToken: true,
      });

      const user = {
        $id: data.localId,
        email,
        name,
      };

      localStorage.setItem(TOKEN_KEY, data.idToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
      localStorage.setItem(USER_KEY, JSON.stringify(user));

      await profileService.create(data.localId, {
        fullName: name,
        email: email,
        phone: "",
        address: "",
        role: "user",
      });

      return user;
    } catch (error) {
      throw new Error(error.response?.data?.error?.message || "Signup failed");
    }
  },

 
  async login(email, password) {
    try {
      const response = await authApi.post(
        `/accounts:signInWithPassword?key=${API_KEY}`,
        {
          email,
          password,
          returnSecureToken: true,
        },
      );

      const data = response.data;

      const account = await authApi.post(`/accounts:lookup?key=${API_KEY}`, {
        idToken: data.idToken,
      });

      const firebaseUser = account.data.users[0];

      const user = {
        $id: firebaseUser.localId,
        email: firebaseUser.email,
        name: firebaseUser.displayName || "",
      };

      localStorage.setItem(TOKEN_KEY, data.idToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
      localStorage.setItem(USER_KEY, JSON.stringify(user));

      return user;
    } catch (error) {
      throw new Error(error.response?.data?.error?.message || "Login failed");
    }
  },
 
  async logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    return true;
  },
 
  async getCurrentUser() {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) return null;

    try {
      const response = await authApi.post(`/accounts:lookup?key=${API_KEY}`, {
        idToken: token,
      });

      const firebaseUser = response.data.users[0];

      const user = {
        $id: firebaseUser.localId,
        email: firebaseUser.email,
        name: firebaseUser.displayName || "",
      };

      localStorage.setItem(USER_KEY, JSON.stringify(user));

      return user;
    } catch (error) {
      await this.logout();
      return null;
    }
  },
 
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated() {
    return !!localStorage.getItem(TOKEN_KEY);
  },
};

export default authService;
