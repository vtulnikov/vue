const app = Vue.createApp({
  data() {
    return {
      counter: 0,
      name:'',
    };
  },
  methods: {
    increment(num = 1) {
      this.counter += num;
    },
    decrement(num = 1) {
      this.counter > 0 ? this.counter  -= num : 0;
    },
    setName(e, surname) {
      this.name = e.target.value + ' ' + surname;
    }
  }
});

app.mount('#events');

