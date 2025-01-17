import { useGlobalStore } from "@/stores/globalStore";
import { useExceptionStore } from "@/stores/exceptionStore";
import { useShowAlertStore } from "@/stores/showAlertStore";

class ApiService {
  constructor(baseURL) {
    this.baseURL = baseURL;
    this.headers = {
      'Access-Control-Allow-Origin': '*',
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    };
  }

  // GET isteği
  async get(endpoint, params = {}) {
    const globalStore = useGlobalStore();
    const exceptionStore = useExceptionStore();
    const showAlertStore = useShowAlertStore();

   
    const formattedParams = globalStore.getQueryParamsFormatted(params)
    try {
      const response = await fetch(`${this.baseURL}/${endpoint}?${formattedParams}`, {
        method: "GET",
        headers: this.headers,
      });

      const data = await response.json();

      if (!response.ok) {
        exceptionStore.setErrors(data.errors);
        return;
      }
      exceptionStore.clearErrors();

      return data;
    } catch (error) {
      showAlertStore.openShowMessage('Bir hata oluştu, lütfen tekrar deneyin.', 'red')
      exceptionStore.setErrors([error.message]);
    }
  }

  // POST isteği
  async post(endpoint, data = {}) {
    const exceptionStore = useExceptionStore();
    const showAlertStore = useShowAlertStore();

    try {
      const response = await fetch(`${this.baseURL}/${endpoint}`, {
        method: "POST",
        headers: this.headers,
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const data = await response.json();
        
        exceptionStore.setErrors(data.errors);
        return;
      }

      exceptionStore.clearErrors();
      return true;
    } catch (error) {
      showAlertStore.openShowMessage('Bir hata oluştu, lütfen tekrar deneyin.', 'red')
      exceptionStore.setErrors([error.message]);
    }
  }
}

export default ApiService;
