import authService from "./authService";
import profileService from "./profileService";
import categoryService from "./categoryService";
import productService from "./productService";
import orderService from "./orderService";
import storageService from "./storageService";

export const firebaseService = {
  isMock: false,

  auth: authService,
  profile: profileService,
  categories: categoryService,
  products: productService,
  orders: orderService,
  storage: storageService,
};