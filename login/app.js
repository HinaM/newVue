var vm = new Vue({
    el: '#app',
    data: {
        account: "",
        pass: "",
        radioValue: false
    },
    methods: {
        accountAuto: function(){

        },
        showToast() {

          if(this.account === "" && this.pass === ""){
            const toastEl = document.getElementById('liveToast');
            const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { autohide: true, delay: 3000 });
            toast.show();
          }
          
        }
    },
    watch: {
        radioValue(newVal,oldVal) {
            if (newVal === true) {
              this.account = '123@gmail.com'
              this.pass = 'abc123'
            } else {
              this.account = ''
              this.pass = ''
            }
          }
    }
})
