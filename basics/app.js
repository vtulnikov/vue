const app = Vue.createApp({
    data() {
        return {
            courseGoalA: 'Finish the course',
            courseGoalB: '<h3>Master Vue and create great apps</h3>',
            vueLink: 'https://vuejs.org',
        }
    },
    methods: {
        outputGoal() {
            return Math.random() * 10 < 5 ? this.courseGoalA : this.courseGoalB;
        }
    }
});

app.mount("#user-goal");