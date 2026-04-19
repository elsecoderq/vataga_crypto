import { NewsService, NewsArticle } from './news.service';
export declare class NewsController {
    private readonly newsService;
    constructor(newsService: NewsService);
    getNews(category?: string, lang?: string): Promise<NewsArticle[]>;
    searchNews(query: string): Promise<NewsArticle[]>;
}
