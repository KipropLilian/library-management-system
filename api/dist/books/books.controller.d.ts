import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { QueryBooksDto } from './dto/query-books.dto';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksDto): Promise<{
        data: ({
            genre: {
                name: string;
                id: number;
            };
        } & {
            createdAt: Date;
            id: number;
            genreId: number;
            title: string;
            author: string;
            isbn: string;
            publishedYear: number;
            totalCopies: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: number): Promise<{
        genre: {
            name: string;
            id: number;
        };
    } & {
        createdAt: Date;
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string;
        publishedYear: number;
        totalCopies: number;
    }>;
    create(dto: CreateBookDto): import("@prisma/client").Prisma.Prisma__BookClient<{
        createdAt: Date;
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string;
        publishedYear: number;
        totalCopies: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, dto: UpdateBookDto): Promise<{
        createdAt: Date;
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string;
        publishedYear: number;
        totalCopies: number;
    }>;
    remove(id: number): Promise<{
        createdAt: Date;
        id: number;
        genreId: number;
        title: string;
        author: string;
        isbn: string;
        publishedYear: number;
        totalCopies: number;
    }>;
}
