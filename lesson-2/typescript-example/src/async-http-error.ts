const getCity = async (): Promise<string> => {
  return "Leipzig";
};

const city = getCity();

type User = {
  id: number;
  name: string;
  email: string;
};

const getUsers = async (): Promise<User[]> => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const data: User[] = await response.json();

  return data;
};
try {
  const users = await getUsers();

  users.forEach((user) => {
    console.log(user.fullName);
  });
} catch (error) {
    if(error instanceof Error) {
        console.log(error.message);
    }
    else {
        console.log(error);
    }
}

const date = new Date();
console.log(date.getFullYear())
console.log(date.getYear())