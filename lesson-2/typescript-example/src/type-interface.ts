// type User = {
//     id: number;
//     name: string;
// }

// type roles = "admin" | "manager" | "client";

// type Admin = User & {
//     permissions: string[]
// }

interface User {
    id: number;
    name: string;
}

interface Admin extends User {
    permissions: string[]
}