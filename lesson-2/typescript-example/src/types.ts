export type Contact = {
    id: number;
    name: string;
    phone: string;
    email: string;
};

export type NewContact = Omit<Contact, 'id'>;

export type ShortContact = Omit<Contact, "id" | "email">;

export type ContactPreview = Pick<Contact, "id" | "name">;

export type ContactUpdate = Partial<Contact>;
