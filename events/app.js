const app = Vue.createApp({
  data() {
    return {
      counter: 0,
    };
  },
  methods: {
    increment(num = 1) {
      this.counter += num;
    },
    decrement(num = 1) {
      this.counter > 0 ? this.counter  -= num : 0;
    }
  }
});

app.mount('#events');

