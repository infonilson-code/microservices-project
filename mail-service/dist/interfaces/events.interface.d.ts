export interface UserCreatedEvent {
    userId: string;
    email: string;
    name: string;
}
export interface BookRentedEvent {
    bookId: string;
    userId: string;
    userEmail: string;
    userName: string;
    bookTitle: string;
    bookAuthor: string;
    rentedAt: Date;
}
