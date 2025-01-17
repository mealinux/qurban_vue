import { defineStore } from "pinia";
import { ref } from "vue";

export const useShowAlertStore = defineStore(
  "showAlertStore",
  {
    state: () => ({
      showMessage: ref(false),
      message: ref(''),
      color: ref('gray')
    }),
    actions: {
      openShowMessage(message = '', color = 'gray'){
        this.showMessage = true
        this.message = message
        this.color = color
      },
      closeShowMessage(){
        this.showMessage = false
      }
    },
  }
);
