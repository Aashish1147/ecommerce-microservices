package com.ecommerce.product.config;

import com.ecommerce.product.model.Category;
import com.ecommerce.product.model.Product;
import com.ecommerce.product.repository.CategoryRepository;
import com.ecommerce.product.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public DataInitializer(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            Category electronics = categoryRepository.save(Category.builder()
                    .name("Electronics")
                    .description("Latest gadgets, laptops, smartphones, and accessories.")
                    .build());

            Category fashion = categoryRepository.save(Category.builder()
                    .name("Fashion")
                    .description("Trendy apparel, shoes, and lifestyle items.")
                    .build());

            Category home = categoryRepository.save(Category.builder()
                    .name("Home & Living")
                    .description("Modern home decor, furniture, and smart appliances.")
                    .build());

            categoryRepository.save(Category.builder()
                    .name("Books & Media")
                    .description("Bestselling books, audiobooks, and software.")
                    .build());

            productRepository.saveAll(Arrays.asList(
                    Product.builder()
                            .name("UltraBook Pro 15")
                            .description("High-performance laptop with 32GB RAM, 1TB NVMe SSD, and M3 Chip.")
                            .price(new BigDecimal("1499.99"))
                            .stockQuantity(25)
                            .categoryId(electronics.getId())
                            .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80")
                            .build(),
                    Product.builder()
                            .name("Noise-Canceling Wireless Headphones")
                            .description("Premium spatial audio with 40-hour battery life and fast USB-C charging.")
                            .price(new BigDecimal("299.50"))
                            .stockQuantity(50)
                            .categoryId(electronics.getId())
                            .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80")
                            .build(),
                    Product.builder()
                            .name("Smart Fitness Watch Ultra")
                            .description("AMOLED display, GPS tracking, heart rate monitoring, and 50m water resistance.")
                            .price(new BigDecimal("199.99"))
                            .stockQuantity(12)
                            .categoryId(electronics.getId())
                            .imageUrl("https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80")
                            .build(),
                    Product.builder()
                            .name("Minimalist Leather Backpack")
                            .description("Crafted from full-grain Italian leather with dedicated 16-inch laptop compartment.")
                            .price(new BigDecimal("129.00"))
                            .stockQuantity(40)
                            .categoryId(fashion.getId())
                            .imageUrl("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80")
                            .build(),
                    Product.builder()
                            .name("Ergonomic Mesh Office Chair")
                            .description("Adjustable lumbar support, 3D armrests, and breathable mesh back panel.")
                            .price(new BigDecimal("349.00"))
                            .stockQuantity(18)
                            .categoryId(home.getId())
                            .imageUrl("https://images.unsplash.com/photo-1580481072645-022f9a6d1270?w=500&auto=format&fit=crop&q=80")
                            .build(),
                    Product.builder()
                            .name("Smart Espresso Machine")
                            .description("19-bar extraction pump with built-in conical grinder and milk frother.")
                            .price(new BigDecimal("599.95"))
                            .stockQuantity(8)
                            .categoryId(home.getId())
                            .imageUrl("https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80")
                            .build()
            ));
        }
    }
}
