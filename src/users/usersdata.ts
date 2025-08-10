type User = {
  id: number;
  email: string;
  password: string;
};

export const users: User[] = [
  {
    id: 1,
    email: "user_1@email.com",
    password: "password1",
  },
  {
    id: 2,
    email: "user_2@email.com",
    password: "password2",
  },
  {
    id: 3,
    email: "user_3@email.com",
    password: "password3",
  },
];
