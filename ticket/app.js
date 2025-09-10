import findByCode, { ticketList } from '../src/ticketList.js';


var vm = new Vue({
    el: '#app',
    data: {
      ticket01List : "NewGuestCode",
      ticketList,
      Msg: "",
      copied: false,
      lastCopied: ''
    },
    methods: {
      findByCode,
      copyCode() {
        const text = this.ticket01List;
  
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text)
            .then(() => this.showCopied(text))
            .catch(() => this.fallbackCopy(text));
          this.Msg = "已複製票券";
          const toastEl = document.getElementById('liveToast');
          const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { autohide: true, delay: 3000 });
          toast.show();
          
        } else {
          // 不支援就用後備方案
          this.fallbackCopy(text);
        }
      },
      copyCodeList(value) {
        const text = this.ticketList[value].code;
  
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text)
            .then(() => this.showCopied(text))
            .catch(() => this.fallbackCopy(text));
          this.Msg = "已複製票券";
          const toastEl = document.getElementById('liveToast');
          const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { autohide: true, delay: 3000 });
          toast.show();
        } else {
          // 不支援就用後備方案
          this.fallbackCopy(text);
        }
      }
    },
    watch: {
        
    }
})
