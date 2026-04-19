"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
let NewsService = class NewsService {
    constructor() {
        this.newsApiUrl = 'https://min-api.cryptocompare.com/data/v2/news/';
    }
    async getNews(category, lang = 'EN') {
        try {
            const url = category
                ? `${this.newsApiUrl}?lang=${lang}&categories=${category}`
                : `${this.newsApiUrl}?lang=${lang}`;
            const response = await fetch(url);
            const data = await response.json();
            if (data.Response === 'Success' && data.Data) {
                return data.Data.map((item) => ({
                    id: item.id,
                    title: item.title,
                    description: item.body,
                    url: item.url,
                    source: item.source_info?.name || item.source,
                    publishedAt: new Date(item.published_on * 1000),
                    imageUrl: item.imageurl,
                }));
            }
            return [];
        }
        catch (error) {
            console.error('Failed to fetch news:', error);
            return this.getMockNews();
        }
    }
    async searchNews(query) {
        const allNews = await this.getNews();
        const lowerQuery = query.toLowerCase();
        return allNews.filter((article) => article.title.toLowerCase().includes(lowerQuery) ||
            article.description.toLowerCase().includes(lowerQuery));
    }
    getMockNews() {
        return [
            {
                id: '1',
                title: 'Bitcoin Reaches New All-Time High',
                description: 'Bitcoin has surpassed previous resistance levels as institutional interest continues to grow.',
                url: 'https://example.com/bitcoin-news',
                source: 'CryptoNews',
                publishedAt: new Date(),
                imageUrl: 'https://via.placeholder.com/150',
            },
            {
                id: '2',
                title: 'DeFi TVL Reaches $100 Billion',
                description: 'Total Value Locked in DeFi protocols has reached a new milestone.',
                url: 'https://example.com/defi-news',
                source: 'DeFi Pulse',
                publishedAt: new Date(),
            },
        ];
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)()
], NewsService);
//# sourceMappingURL=news.service.js.map