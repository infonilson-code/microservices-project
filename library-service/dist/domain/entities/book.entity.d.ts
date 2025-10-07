export declare class Book {
    id: string;
    title: string;
    author: string;
    isbn?: string;
    available: boolean;
    rentedBy?: string;
    rentedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
