const app = Vue.createApp({
  data() {
    return {
      counter: 0,
    };
  },
  methods: {
    increment() {
      this.counter++;
    },
    decrement() {
      this.counter > 0 ? this.counter-- : 0;
    }
  }
});

app.mount('#events');

