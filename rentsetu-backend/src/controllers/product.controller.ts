import { Request, Response } from 'express';
import { ProductService, ProductFilters } from '../services/product.service';

export class ProductController {
    static async getProducts(req: Request, res: Response) {
        try {
            const filters: ProductFilters = {
                category: req.query.category as string,
                search: req.query.search as string,
                city: req.query.city as string,
                minPrice: req.query.minPrice ? parseInt(req.query.minPrice as string) : undefined,
                maxPrice: req.query.maxPrice ? parseInt(req.query.maxPrice as string) : undefined,
                sortBy: req.query.sortBy as string,
                page: req.query.page ? parseInt(req.query.page as string) : 1,
                limit: req.query.limit ? parseInt(req.query.limit as string) : 12,
            };

            const result = await ProductService.getProducts(filters);
            res.json({ success: true, data: result });
        } catch (error) {
            console.error("Error in getProducts:", error);
            res.status(500).json({ success: false, error: "Failed to fetch products" });
        }
    }
}
