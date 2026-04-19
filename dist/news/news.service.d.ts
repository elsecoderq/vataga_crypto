export interface NewsArticle {
    id: string;
    title: string;
    description: string;
    url: string;
    source: string;
    publishedAt: Date;
    imageUrl?: string;
}
export declare class NewsService {
    private readonly newsApiUrl;
    getNews(category?: string, lang?: string): Promise<NewsArticle[]>;
    searchNews(query: string): Promise<NewsArticle[]>;
    private getMockNews;
}
