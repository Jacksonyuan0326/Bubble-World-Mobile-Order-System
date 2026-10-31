package com.bubbleworld.ordersystem.config;

import java.io.InputStream;
import java.math.BigDecimal;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import com.bubbleworld.ordersystem.domain.ItemCategory;
import com.bubbleworld.ordersystem.domain.MenuItem;
import com.bubbleworld.ordersystem.repository.MenuItemRepository;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedMenu(MenuItemRepository menuItemRepository) {
        return args -> {
            boolean legacyPlaceholder = menuItemRepository.findAll().stream()
                    .anyMatch(item -> "Classic Combo".equals(item.getNameEn())
                            || "Oreo Marshmallow".equals(item.getNameEn()));
            if (menuItemRepository.count() > 0 && !legacyPlaceholder) {
                return;
            }
            if (legacyPlaceholder) {
                menuItemRepository.deleteAll();
            }

            ObjectMapper mapper = new ObjectMapper();
            try (InputStream input = new ClassPathResource("menu-seed.json").getInputStream()) {
                List<SeedItem> seeds = mapper.readValue(input, new TypeReference<List<SeedItem>>() {});
                List<MenuItem> items = seeds.stream().map(DataSeeder::toEntity).toList();
                menuItemRepository.saveAll(items);
            }
        };
    }

    private static MenuItem toEntity(SeedItem seed) {
        MenuItem item = new MenuItem();
        item.setNameZh(seed.nameZh);
        item.setNameEn(seed.nameEn);
        item.setDescriptionZh(seed.descriptionZh);
        item.setDescriptionEn(seed.descriptionEn);
        item.setPrice(new BigDecimal(seed.price));
        item.setImageUrl(seed.imageUrl == null || seed.imageUrl.isBlank() ? null : seed.imageUrl);
        item.setCategory(ItemCategory.valueOf(seed.category));
        item.setSubcategory(seed.subcategory);
        item.setAvailable(seed.available);
        return item;
    }

    private static class SeedItem {
        public String nameZh;
        public String nameEn;
        public String descriptionZh;
        public String descriptionEn;
        public String price;
        public String imageUrl;
        public String category;
        public String subcategory;
        public boolean available;
    }
}
