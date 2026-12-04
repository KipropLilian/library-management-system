export declare class QueryBooksDto {
    sort?: 'title' | 'author';
    genreId?: number;
    search?: string;
    page: number;
    limit: number;
}
