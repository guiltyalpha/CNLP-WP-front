import { AxiosResponse } from "axios";

import { ApiService } from "../api";

class SubscriptionService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.NEXT_PUBLIC_APP_API_HOST
      ? new ApiService(process.env.NEXT_PUBLIC_APP_API_HOST)
      : null;
  }

  postSubscription = (body: {
    email: string;
    reCaptchaToken: string;
  }): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post("/email", body);
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const subscriptionService = new SubscriptionService();
