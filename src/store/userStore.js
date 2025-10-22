import { reactive } from 'vue';

export const userStore = reactive({
  users: [
    {
      username: 'AdminUser',
      email: 'admin@example.com',
      password: 'admin123',
      isAdmin: true
    },
    {
      username: 'adam',
      email: 'adam@gmail.com',
      password: 'a',
      isAdmin: false
    }
  ],

  addUser(user) {
    this.users.push(user);
  }
});
