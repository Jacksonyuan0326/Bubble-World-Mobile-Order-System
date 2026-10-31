const FOOD_MENUS = [
    {
        "id": "chefs-selection",
        "nameZh": "主廚精選",
        "nameEn": "Chef's Selection",
        "icon": "👨‍🍳",
        "items": [
            {
                "id": "33c905b9-799c-4a75-8388-6b302a90c908",
                "zh": "孜然牛/羊",
                "en": "Cumin Beef or Lamb",
                "image": "https://d1w7312wesee68.cloudfront.net/SsAPo3ar-sVqyOS4JwSNmerSkvd5ctwtagxyz-woojc/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/105a3b67-03e4-4994-a47e-4fc047560bee.png",
                "price": 16.95,
                "descZh": "孜然牛/羊，以大豆、小麦、牛肉、羊肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Cumin Beef or Lamb is made with Soy, Wheat, Beef, Lamb. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "f98f462a-93a6-496e-9b33-e95bb445a66a",
                "zh": "宮保雞/牛/蝦",
                "en": "Kung Pao Chicken / Beef / Shrimp Balls",
                "image": "https://d1w7312wesee68.cloudfront.net/ut_QWY6MNRB0emXF9AwJ8I6tZEbRld1mtBCs321V1WI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8cd1ee90-dc4b-40cc-a6da-59268e655353.png",
                "price": 15.95,
                "descZh": "宮保雞/牛/蝦，以花生、甲壳类、大豆、小麦制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：花生、甲壳类、大豆、小麦。",
                "descEn": "Kung Pao Chicken / Beef / Shrimp Balls is made with Peanut, Shellfish, Soy, Wheat. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Peanut, Shellfish, Soy, Wheat."
            },
            {
                "id": "4548779b-f7d0-443b-b74c-ee62370e17a2",
                "zh": "椒麻雞",
                "en": "Spiced Chicken Cutlet in Chili Sauce",
                "image": "https://d1w7312wesee68.cloudfront.net/TfRJRrAkDz_4eFN2DiHNnuk3hBAzKREsZfDvfI5GA2I/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/0464fa62-51a7-45fa-8e88-94fd460e5171.png",
                "price": 15.95,
                "descZh": "椒麻雞，以芝麻、大豆、小麦、鸡肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：芝麻、大豆、小麦。",
                "descEn": "Spiced Chicken Cutlet in Chili Sauce is made with Sesame, Soy, Wheat, Chicken. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Sesame, Soy, Wheat."
            },
            {
                "id": "8e21444f-3830-4078-a196-f4c00c19f503",
                "zh": "回鍋肉",
                "en": "Garlic & Chili Pork with Cabbage",
                "image": "https://d1w7312wesee68.cloudfront.net/tnCkN_HtE-8uxVXw-XKE7X96SRiuqb-u3zg01l9qSgo/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/54c00888-5a11-457e-a674-72a5c5f733ed.png",
                "price": 15.95,
                "descZh": "回鍋肉，以大豆、小麦、猪肉、蔬菜制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Garlic & Chili Pork with Cabbage is made with Soy, Wheat, Pork, Vegetables. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "50c93c82-c6c1-4959-a62e-183514eba31a",
                "zh": "蔥爆牛/羊肉",
                "en": "Stir Fried Beef or Lamb with Green Onions",
                "image": "https://d1w7312wesee68.cloudfront.net/EHa-ISkbWqYKGarNkqI2KD5bjj8bZ3-zKr17x-tV3kE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/50c980de-3682-4b36-a916-42e1cd6bcf7c.png",
                "price": 16.95,
                "descZh": "蔥爆牛/羊肉，以大豆、小麦、牛肉、羊肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Stir Fried Beef or Lamb with Green Onions is made with Soy, Wheat, Beef, Lamb. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "dc49a264-7347-4ca9-800f-c0fe4349e124",
                "zh": "糖醋雞塊/魚排/豬肉",
                "en": "Sweet & Sour Chicken / Fish Fillet / Pork",
                "image": "https://d1w7312wesee68.cloudfront.net/NEYQIzuhe4O1UIsUF9dgk1dvBiJAqpXtwXnEWrqm84E/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/d482433c-2d26-46a5-9896-441120b61c1a.png",
                "price": 15.95,
                "descZh": "糖醋雞塊/魚排/豬肉，以鱼类、大豆、小麦、鸡肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：鱼类、大豆、小麦。",
                "descEn": "Sweet & Sour Chicken / Fish Fillet / Pork is made with Fish, Soy, Wheat, Chicken. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Fish, Soy, Wheat."
            },
            {
                "id": "5b8491ed-ccdb-4caf-a2ce-1d6f8376f830",
                "zh": "熱炒時蔬",
                "en": "Stir Fried Seasonal Vegetables",
                "image": "https://d1w7312wesee68.cloudfront.net/9_tSMYVXBYwLUTZFlPjsLhsW3fbmP-dLs2QraYuF99M/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/46001a4c-f3d1-4712-a6b4-759e1687fcae.png",
                "price": 12.95,
                "descZh": "熱炒時蔬，以大豆、小麦、蔬菜制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Stir Fried Seasonal Vegetables is made with Soy, Wheat, Vegetables. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            }
        ]
    },
    {
        "id": "grilled-pots-and-pans",
        "nameZh": "砂鍋鐵板",
        "nameEn": "Grilled Pots & Pans",
        "icon": "🥘",
        "items": [
            {
                "id": "542b93e3-2d09-448d-a1ea-dfbf1f4bcec2",
                "zh": "鐵板雞/牛",
                "en": "Hot Pan Stir-Fried Beef or Chicken with Egg on Side",
                "image": "https://d1w7312wesee68.cloudfront.net/BeFgnY217KGIMdG6AC6VIr7DfeJYoqpGy-6XtrJ450I/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/680f3417-e8bf-45c5-8d14-9708df424e7f.png",
                "price": 17.95,
                "descZh": "鐵板雞/牛，以鸡蛋、大豆、小麦、牛肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：鸡蛋、大豆、小麦。",
                "descEn": "Hot Pan Stir-Fried Beef or Chicken with Egg on Side is made with Egg, Soy, Wheat, Beef. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Egg, Soy, Wheat."
            },
            {
                "id": "6c4a5a24-dad6-4fd0-a42c-65ad4e02cab9",
                "zh": "三杯雞/杏鮑菇",
                "en": "Basil Garlic Trio Sauce - Chicken or King Oyster Mushroom",
                "image": "https://d1w7312wesee68.cloudfront.net/-B9oYrZYryQgImdxJi_wifXZUWCd8Iue5NmPKtAmylY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8af9db00-6aae-4ed5-825d-f118cd44f12d.png",
                "price": 17.95,
                "descZh": "三杯雞/杏鮑菇，以大豆、小麦、鸡肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Basil Garlic Trio Sauce - Chicken or King Oyster Mushroom is made with Soy, Wheat, Chicken. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "4873b9ca-00a9-4ce3-a740-155ca3904417",
                "zh": "台式控肉",
                "en": "Traditional Braised Pork Belly",
                "image": "https://d1w7312wesee68.cloudfront.net/XHjRR82dDfuVyFkwGYsfDL6gDbTXGdAh8kqp5B5fox8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/4f62846f-d29e-436f-b793-951f472ce3ea.png",
                "price": 17.95,
                "descZh": "台式控肉，以大豆、小麦、猪肉制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Traditional Braised Pork Belly is made with Soy, Wheat, Pork. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "afa09f06-e80a-40ad-b3f8-53a8f161ffaa",
                "zh": "五更腸旺",
                "en": "Stir-Fried Pork Intestines with Pork Blood",
                "image": "https://d1w7312wesee68.cloudfront.net/Blj3Es00L3Wsm0oDm_1rPBma6TW_eARa9vxf8VOIOcg/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/1ea61272-9b6b-4dc8-8248-a2f5f6cebc4c.png",
                "price": 16.95,
                "descZh": "五更腸旺，以大豆、小麦、猪肉、猪肠制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Stir-Fried Pork Intestines with Pork Blood is made with Soy, Wheat, Pork, Pork Intestine. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "4b58b503-2160-4cb2-9a76-e540e0bec7ff",
                "zh": "牛筋腩茄子煲",
                "en": "Braised Beef Brisket & Tendon with Eggplant",
                "image": "https://d1w7312wesee68.cloudfront.net/ZqCm6_EEIF1nWBNfkaiti3BJNWTr15EXgBVH2ZOAzgs/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/5667e49f-ce6b-4f19-9170-ed80dea7b944.png",
                "price": 17.95,
                "descZh": "牛筋腩茄子煲，以大豆、小麦、牛肉、茄子制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Beef Brisket & Tendon with Eggplant is made with Soy, Wheat, Beef, Eggplant. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "cbad934e-6358-4d01-8b8d-525b29d3390a",
                "zh": "斑腩豆腐煲",
                "en": "Braised Tofu with Fish Fillet & Bacon",
                "image": "https://d1w7312wesee68.cloudfront.net/YSsRrxr3P97-5oiadpdIzzlmzUtK-8IN-M6MItwWkso/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/b42c2198-de19-4af2-a738-707225d23cd2.png",
                "price": 17.95,
                "descZh": "斑腩豆腐煲，以鱼类、大豆、小麦、豆腐制成。套餐附兩樣小菜、白飯與紅/綠茶。可能含过敏原：鱼类、大豆、小麦。",
                "descEn": "Braised Tofu with Fish Fillet & Bacon is made with Fish, Soy, Wheat, Tofu. Combo comes with two side dishes, steamed rice and black or green tea。 May contain allergens: Fish, Soy, Wheat."
            }
        ]
    },
    {
        "id": "deep-fried",
        "nameZh": "酥炸",
        "nameEn": "Deep Fried",
        "icon": "🍤",
        "items": [
            {
                "id": "3f20f07b-3698-4a21-b788-e2df4ec20af7",
                "zh": "炸魚排",
                "en": "Fried Fish Fillet",
                "image": "https://d1w7312wesee68.cloudfront.net/QfHczHT2zXPbwt4GaQdrB5SPDnJSiGSqwdKHD4rxleE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/1eca5140-c68a-4234-857d-05b134f91a47.png",
                "price": 12.5,
                "descZh": "炸魚排，以鱼类、小麦、大豆制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：鱼类、小麦、大豆。",
                "descEn": "Fried Fish Fillet is made with Fish, Wheat, Soy. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Fish, Wheat, Soy."
            },
            {
                "id": "1bdb5823-376c-4e1c-bc26-0339f562f617",
                "zh": "鳳梨蝦球",
                "en": "Pineapple Shrimp Balls",
                "image": "https://d1w7312wesee68.cloudfront.net/mphD2YUhlfdEvXNXgDov2XM0P-E8H9NtgLgMmz4h8fU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/f7f98ae5-f44f-43a5-b809-526252aa82d3.png",
                "price": 13.95,
                "descZh": "鳳梨蝦球，以甲壳类、大豆、小麦、凤梨制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：甲壳类、大豆、小麦。",
                "descEn": "Pineapple Shrimp Balls is made with Shellfish, Soy, Wheat, Pineapple. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Shellfish, Soy, Wheat."
            },
            {
                "id": "1951fe43-65dd-4044-9df8-ab405a7a77e1",
                "zh": "椒鹽鮮魷",
                "en": "Garlic & Chili Squid Rolls",
                "image": "https://d1w7312wesee68.cloudfront.net/Kixmx5ZZSB4Zl9TkeRFhq5TBiumOpk5spkXtAmFs-O4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/f17638ae-7b63-451d-8b99-946ed26ef754.png",
                "price": 12.95,
                "descZh": "椒鹽鮮魷，以甲壳类、大豆、小麦制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：甲壳类、大豆、小麦。",
                "descEn": "Garlic & Chili Squid Rolls is made with Shellfish, Soy, Wheat. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Shellfish, Soy, Wheat."
            },
            {
                "id": "05d15c69-4335-4ada-b185-b8aa5a78dd95",
                "zh": "雞排",
                "en": "Boneless Chicken Leg",
                "image": "https://d1w7312wesee68.cloudfront.net/y8kUuagd3vwwaSr2M-cLwSIxfpdoj75agQCTBzoz1TE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/95c6d6ea-4e98-4378-a162-2386cbf637ef.png",
                "price": 11.5,
                "descZh": "雞排，以大豆、小麦、鸡肉制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Boneless Chicken Leg is made with Soy, Wheat, Chicken. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "bceb09d2-3924-40f2-8f99-273aa836b62d",
                "zh": "台式排骨",
                "en": "Taiwanese Pork Chop",
                "image": "https://d1w7312wesee68.cloudfront.net/ttpbAbY90Huptsemed7KCzlc-Q22DjWXFGhviAli938/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/06352a42-46c9-45ec-abc8-ddcf2a4aa24b.png",
                "price": 11.5,
                "descZh": "台式排骨，以大豆、小麦、猪肉制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Taiwanese Pork Chop is made with Soy, Wheat, Pork. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "9b856321-23c0-4d7d-a172-1eb3fe61f8ee",
                "zh": "日式豬排",
                "en": "Boneless Pork Cutlet",
                "image": "https://d1w7312wesee68.cloudfront.net/OorIwdpHGsVuTJUF2jMGkwN_k3P44BXr35NojBhYy3M/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6ba9f53b-b1eb-4aed-8411-92e6e99ebb8e.png",
                "price": 11.5,
                "descZh": "日式豬排，以大豆、小麦、猪肉制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Boneless Pork Cutlet is made with Soy, Wheat, Pork. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "ea198d17-c847-41ce-90da-726b9ec204f5",
                "zh": "魷魚鬚",
                "en": "Squid Tentacles",
                "image": "https://d1w7312wesee68.cloudfront.net/a10JQoWi913JiRQ_ZiZnqnajO6q7w60nmn-0wEGxznU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/949caf4f-aab4-4d76-b247-722b4ecd3bb4.png",
                "price": 12.5,
                "descZh": "魷魚鬚，以甲壳类、鱼类、大豆、小麦制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：甲壳类、鱼类、大豆、小麦。",
                "descEn": "Squid Tentacles is made with Shellfish, Fish, Soy, Wheat. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Shellfish, Fish, Soy, Wheat."
            },
            {
                "id": "ee4987aa-2a62-4ca6-aa6e-febd7bc743fc",
                "zh": "鹽酥雞",
                "en": "Salt & Pepper Chicken Nuggets",
                "image": "https://d1w7312wesee68.cloudfront.net/tgmD6u7nIKnnnsee46aUBlD1LNZCFMH1j_dcP-3aU-o/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/4154228a-63a7-4259-887b-c3d344503682.png",
                "price": 12.5,
                "descZh": "鹽酥雞，以大豆、小麦、鸡肉制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Salt & Pepper Chicken Nuggets is made with Soy, Wheat, Chicken. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "531cc963-16a9-4074-924f-4e091c75c6c4",
                "zh": "炸物拼盤",
                "en": "Assorted Deep Fried Platter",
                "image": "https://d1w7312wesee68.cloudfront.net/rAzF_M5JwlADO_dAsLflrYcNJz2eezHwyq8WvH_sU6k/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/3135f4e4-86fd-42e0-9007-9a311e4c3664.png",
                "price": 24.95,
                "descZh": "炸物拼盤，以牛奶、小麦、大豆制成。套餐可選：肉燥飯＋兩樣小菜＋紅/綠茶，或湯麵＋紅/綠茶。可能含过敏原：牛奶、小麦、大豆。",
                "descEn": "Assorted Deep Fried Platter is made with Milk, Wheat, Soy. Combo options: rice with meat sauce, two side dishes and black or green tea; or noodle soup with black or green tea。 May contain allergens: Milk, Wheat, Soy."
            }
        ]
    },
    {
        "id": "rice-dishes",
        "nameZh": "飯類",
        "nameEn": "Rice Dishes",
        "icon": "🍚",
        "items": [
            {
                "id": "e5dcb241-a801-4259-b0c4-8c022101e2db",
                "zh": "排骨/雞排炒飯",
                "en": "Pork Chop or Boneless Chicken Leg Fried Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/mdMdbp5GRuQsmSzZYuv9U026IzfCSMXNyGEtN4T7RqE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8f4efa49-a2de-4672-ac52-08b6a900e0d5.png",
                "price": 18.95,
                "descZh": "排骨/雞排炒飯，以大豆、小麦、鸡肉、猪肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Pork Chop or Boneless Chicken Leg Fried Rice is made with Soy, Wheat, Chicken, Pork. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "244f80fe-8fa1-4e9d-b461-c30d2583a06d",
                "zh": "夏威夷炒飯",
                "en": "Hawaiian Fried Rice with Meat Floss",
                "image": "https://d1w7312wesee68.cloudfront.net/45Lcnf7NH-Q99xmfK4ATCmzGiGOp9Da8XhkuYTTcfkI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/527b62eb-7489-40d9-a16e-3f42739131a5.png",
                "price": 16.5,
                "descZh": "夏威夷炒飯，以大豆、小麦、米饭制成。可能含过敏原：大豆、小麦。",
                "descEn": "Hawaiian Fried Rice with Meat Floss is made with Soy, Wheat, Rice. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "43ffe31e-28cd-4283-a369-ef176ea24195",
                "zh": "素炒飯",
                "en": "Vegetarian Egg Fried Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/sXdfJSuwa2k9_UtvYX9vdM9VrIuD6-S8fN_xKpAFE78/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/d149b49a-6d8b-4e2c-b3cc-72195328bdf6.png",
                "price": 14.95,
                "descZh": "素炒飯，以鸡蛋、大豆、小麦、米饭制成。可能含过敏原：鸡蛋、大豆、小麦。",
                "descEn": "Vegetarian Egg Fried Rice is made with Egg, Soy, Wheat, Rice. May contain allergens: Egg, Soy, Wheat。 May contain allergens: Egg, Soy, Wheat."
            },
            {
                "id": "3ffbc11a-3e35-414d-8c87-445158545f24",
                "zh": "火腿蛋炒飯",
                "en": "Ham & Egg Fried Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/gwRiGq-fnvsAwzlB2SbYrvWXJEnT8irn3YjAPxS-4k8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6113271f-3ec1-4430-ada8-909041dac994.png",
                "price": 14.95,
                "descZh": "火腿蛋炒飯，以鸡蛋、大豆、小麦、猪肉制成。可能含过敏原：鸡蛋、大豆、小麦。",
                "descEn": "Ham & Egg Fried Rice is made with Egg, Soy, Wheat, Pork. May contain allergens: Egg, Soy, Wheat。 May contain allergens: Egg, Soy, Wheat."
            },
            {
                "id": "2dd18b98-d9c7-47d9-9ed7-1ef3fd48f6cf",
                "zh": "照燒雞肉炒飯",
                "en": "Teriyaki Chicken Fried Rice with Fish Flakes",
                "image": "https://d1w7312wesee68.cloudfront.net/5mToGojljGoyTl_t7L3_TRNz3qjF1j5kD0Inpcr2bog/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/c32827e7-0794-4ac9-b737-9496aa6a3c0f.png",
                "price": 16.95,
                "descZh": "照燒雞肉炒飯，以鱼类、大豆、小麦、鸡肉制成。可能含过敏原：鱼类、大豆、小麦。",
                "descEn": "Teriyaki Chicken Fried Rice with Fish Flakes is made with Fish, Soy, Wheat, Chicken. May contain allergens: Fish, Soy, Wheat。 May contain allergens: Fish, Soy, Wheat."
            },
            {
                "id": "abd95a2a-caa3-4e62-b4de-c5c5c55cfb33",
                "zh": "蝦仁蛋炒飯",
                "en": "Shrimp & Egg Fried Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/wl93LQ0bXjelPnAhcMuQ3YxMlTRmPBETTXx-lCzfdfY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/86c2dc5a-4bd5-4239-bbc9-6a63aeb905ff.png",
                "price": 16.5,
                "descZh": "蝦仁蛋炒飯，以甲壳类、鸡蛋、大豆、小麦制成。可能含过敏原：甲壳类、鸡蛋、大豆、小麦。",
                "descEn": "Shrimp & Egg Fried Rice is made with Shellfish, Egg, Soy, Wheat. May contain allergens: Shellfish, Egg, Soy, Wheat。 May contain allergens: Shellfish, Egg, Soy, Wheat."
            },
            {
                "id": "0ca81a8c-aac6-4dc7-a920-d8c7ce08151e",
                "zh": "台式香腸炒飯",
                "en": "Taiwanese Sausage Fried Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/jeLtGRp8kE72MV_HA6Wp6ynS01Sbbf7FofHCb3v372A/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6c63dac8-3557-421b-b63a-42b9cd41af78.png",
                "price": 16.5,
                "descZh": "台式香腸炒飯，以大豆、小麦、猪肉、猪肠制成。可能含过敏原：大豆、小麦。",
                "descEn": "Taiwanese Sausage Fried Rice is made with Soy, Wheat, Pork, Pork Intestine. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "96ef7b61-004c-48f7-8fd6-e2022eeb19bf",
                "zh": "泡菜炒飯",
                "en": "Kimchi Fried Rice with Shredded Pork",
                "image": "https://d1w7312wesee68.cloudfront.net/KmIETHMhxLvtYXdaEisfkQA-BIp9-xtddy7pqAo7PH4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/399e91b0-f4ff-47cb-b9eb-ec5550e91df6.png",
                "price": 16.5,
                "descZh": "泡菜炒飯，以大豆、小麦、猪肉、蔬菜制成。可能含过敏原：大豆、小麦。",
                "descEn": "Kimchi Fried Rice with Shredded Pork is made with Soy, Wheat, Pork, Vegetables. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "503a4a69-6077-4f4f-bf8a-4fa16228899a",
                "zh": "牛腩燴飯",
                "en": "Beef Brisket on Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/5DMgwnolWAJV2fbGoJ_d-0r92m60HDMCVH8bA-BRkQQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/a5e0ba71-4d63-4208-a62d-c9127f915ba0.png",
                "price": 16.95,
                "descZh": "牛腩燴飯，以大豆、小麦、牛肉、米饭制成。可能含过敏原：大豆、小麦。",
                "descEn": "Beef Brisket on Rice is made with Soy, Wheat, Beef, Rice. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "10d73176-bc27-41b1-8c3f-e074b693ef13",
                "zh": "烤肉蓋飯",
                "en": "BBQ Meat Slices on Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/wBnyzwaMnKCoJ_WiLjfKICCf0xw35GCjWA0SS5N1uuk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/52abe2d4-cf99-4c22-bfaf-ef0a747b9397.png",
                "price": 16.5,
                "descZh": "烤肉蓋飯，以大豆、小麦、米饭制成。可能含过敏原：大豆、小麦。",
                "descEn": "BBQ Meat Slices on Rice is made with Soy, Wheat, Rice. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "0896202a-182b-489d-87db-fdb7b95ef5ce",
                "zh": "沙茶牛/羊燴飯",
                "en": "Satay Beef or Lamb on Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/77T-j6OhY29CSRD_yyS7e4m7tkfGCxhkBVv1qX8u6DM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/c03b4963-f327-44dd-927b-516f9ce85704.png",
                "price": 16.95,
                "descZh": "沙茶牛/羊燴飯，以大豆、小麦、牛肉、羊肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Satay Beef or Lamb on Rice is made with Soy, Wheat, Beef, Lamb. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "7f3b9fe1-7168-4abc-9998-b612efb23580",
                "zh": "滷肉飯",
                "en": "Meat Sauce on Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/taeDzECZB_eRDmwmYvV4SQRcMjVHXeAghd-fVTgmvEE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/f2949528-5e0a-4b5d-88c0-a0ccf28dc229.png",
                "price": 11.95,
                "descZh": "滷肉飯，以大豆、小麦、米饭制成。可能含过敏原：大豆、小麦。",
                "descEn": "Meat Sauce on Rice is made with Soy, Wheat, Rice. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "2359ce9a-8355-4222-8c3c-c924e8c5a72d",
                "zh": "咖喱牛腩/雞飯",
                "en": "Curry Beef Brisket or Chicken on Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/IvmWBjw2JABxlBIqJN23hX2j6Vls6OlmKN-WcwmNYuY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/d6ac7bc6-7ee9-4c8c-87ab-cde84c47d4e3.png",
                "price": 16.95,
                "descZh": "咖喱牛腩/雞飯，以大豆、小麦、牛肉、鸡肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Curry Beef Brisket or Chicken on Rice is made with Soy, Wheat, Beef, Chicken. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "735c725b-c58e-4603-a62e-5db558097237",
                "zh": "白飯",
                "en": "Steamed Rice",
                "image": "https://d1w7312wesee68.cloudfront.net/g6yAbGut5IZj3-QGhn_tuPy_GNKPMk3-kENErXP3k_0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/a3548c44-6c5c-4206-9f84-c9566f971074.png",
                "price": 2.5,
                "descZh": "白飯，以米饭制成。",
                "descEn": "Steamed Rice is made with Rice."
            }
        ]
    },
    {
        "id": "noodles-and-soup",
        "nameZh": "麵 & 湯",
        "nameEn": "Noodles & Soup",
        "icon": "🍜",
        "items": [
            {
                "id": "73ae4dc0-a55f-459c-9d54-4b998b7c0a41",
                "zh": "紅燒牛肉麵",
                "en": "Classic Beef Noodle Soup",
                "image": "https://d1w7312wesee68.cloudfront.net/4vZRdz_C7MDzQJLW4ERFs0_08br0a-38XV4ZFDEkGCk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9a8fd29d-29bd-426e-b51c-23a211927d82.png",
                "price": 16.95,
                "descZh": "紅燒牛肉麵，以小麦、大豆、牛肉制成。可能含过敏原：小麦、大豆。",
                "descEn": "Classic Beef Noodle Soup is made with Wheat, Soy, Beef. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "ea5e763a-a4fa-4d52-9391-02aada202699",
                "zh": "麻辣牛肉麵",
                "en": "Spicy Beef Noodle Soup",
                "image": "https://d1w7312wesee68.cloudfront.net/I8IwOlrZXafENxCKlRlbxGkAXXKQipzEuDVuXi1wps4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/dbe5195b-caba-4e35-8850-1de664032468.png",
                "price": 17.95,
                "descZh": "麻辣牛肉麵，以芝麻、小麦、大豆、牛肉制成。可能含过敏原：芝麻、小麦、大豆。",
                "descEn": "Spicy Beef Noodle Soup is made with Sesame, Wheat, Soy, Beef. May contain allergens: Sesame, Wheat, Soy。 May contain allergens: Sesame, Wheat, Soy."
            },
            {
                "id": "737866dc-16f4-4161-8357-cac81d5f173f",
                "zh": "乾麵",
                "en": "Meat Sauce Noodle with Marinated Egg",
                "image": "https://d1w7312wesee68.cloudfront.net/w9FTTXxCjlzwdavR5lxJA1OaEAzcJKCgw1LUmnW4hhQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/697f5e23-01e2-45e7-95e6-f4e935ab6856.png",
                "price": 11.95,
                "descZh": "乾麵，以鸡蛋、小麦、大豆制成。可能含过敏原：鸡蛋、小麦、大豆。",
                "descEn": "Meat Sauce Noodle with Marinated Egg is made with Egg, Wheat, Soy. May contain allergens: Egg, Wheat, Soy。 May contain allergens: Egg, Wheat, Soy."
            },
            {
                "id": "39df61bf-9f76-45ec-aa7b-4a0230436605",
                "zh": "大腸麵線",
                "en": "Pork Intestine Rice Noodle",
                "image": "https://d1w7312wesee68.cloudfront.net/J5VncrUjtCRVuU31rJXCsp5LekrsmLl2SUZv_lK67Uw/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/fdd8a3d0-9b28-4c88-8594-c940c42c900e.png",
                "price": 12.95,
                "descZh": "大腸麵線，以小麦、大豆、猪肉、猪肠制成。可能含过敏原：小麦、大豆。",
                "descEn": "Pork Intestine Rice Noodle is made with Wheat, Soy, Pork, Pork Intestine. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "7fe701e7-07d5-4165-8205-5240fc5c9e4e",
                "zh": "肉燥湯麵/米粉",
                "en": "Meat Sauce Noodle or Rice Noodle Soup with Egg",
                "image": "https://d1w7312wesee68.cloudfront.net/F9FsgBywbTrlFiszwaWq02CcFFwTVBDz7Lke743IBgQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/fd66e247-61ce-4afd-a847-1f86c62a1d3d.png",
                "price": 12.95,
                "descZh": "肉燥湯麵/米粉，以鸡蛋、小麦、大豆、猪肉制成。附蛋。可能含过敏原：鸡蛋、小麦、大豆。",
                "descEn": "Meat Sauce Noodle or Rice Noodle Soup with Egg is made with Egg, Wheat, Soy, Pork. May contain allergens: Egg, Wheat, Soy。 May contain allergens: Egg, Wheat, Soy."
            },
            {
                "id": "1d6cdd95-22aa-407b-979f-907dc7ee6733",
                "zh": "清湯麵",
                "en": "Plain Noodle Soup",
                "image": "https://d1w7312wesee68.cloudfront.net/IB881nKpBcpJATZoQEKMfyi4tlRwARowVqXMqZfpYCY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/cb4682bf-66f4-4d55-b26e-42e1f2237edf.png",
                "price": 7.5,
                "descZh": "清湯麵，以小麦制成。可能含过敏原：小麦。",
                "descEn": "Plain Noodle Soup is made with Wheat. May contain allergens: Wheat。 May contain allergens: Wheat."
            },
            {
                "id": "ca74007a-e1dd-44e8-b619-618b01c7fe24",
                "zh": "明太子炒烏冬",
                "en": "Mentaiko Yaki-Udon",
                "image": "https://d1w7312wesee68.cloudfront.net/wd1OJ28XyA6zBy5QQLe8Xei38-Eiu4myW9HaIFtefFg/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8ca48ca7-5a38-4850-9d04-244549a62f1d.png",
                "price": 14.95,
                "descZh": "明太子炒烏冬，以鱼类、小麦、大豆制成。可能含过敏原：鱼类、小麦、大豆。",
                "descEn": "Mentaiko Yaki-Udon is made with Fish, Wheat, Soy. May contain allergens: Fish, Wheat, Soy。 May contain allergens: Fish, Wheat, Soy."
            },
            {
                "id": "e13579cb-a8a8-4f5a-bd89-330b620d549a",
                "zh": "素炒麵",
                "en": "Vegetarian Fried Noodle",
                "image": "https://d1w7312wesee68.cloudfront.net/kXVlrdMWMQACozHfHUVcE4djfmCb56g0Tv-Hhx6mJAY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/61ac12cb-bc15-457f-bc4e-0572a5739785.png",
                "price": 19.95,
                "descZh": "素炒麵，以小麦、大豆制成。可能含过敏原：小麦、大豆。",
                "descEn": "Vegetarian Fried Noodle is made with Wheat, Soy. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "435514a7-c2b5-42bf-9af7-fe3b26b811f3",
                "zh": "海鮮炒麵/烏冬",
                "en": "Seafood Fried Noodles or Udon",
                "image": "https://d1w7312wesee68.cloudfront.net/Fl36IgiqRgNJl3K2dTcUfLoHLnLc5hqNizDC5DZ45dI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/929dd538-2152-47b4-8089-d011051a989a.png",
                "price": 20.95,
                "descZh": "海鮮炒麵/烏冬，以甲壳类、小麦、大豆制成。可能含过敏原：甲壳类、小麦、大豆。",
                "descEn": "Seafood Fried Noodles or Udon is made with Shellfish, Wheat, Soy. May contain allergens: Shellfish, Wheat, Soy。 May contain allergens: Shellfish, Wheat, Soy."
            },
            {
                "id": "16d8b3d0-cb2d-43c1-be35-6d0f20613cdc",
                "zh": "台式炒米粉",
                "en": "Stir-Fried Rice Noodle with Meat Sauce",
                "image": "https://d1w7312wesee68.cloudfront.net/o3j1Acgr13bp-6uyR5ihczAHxK76mbw88KML5uf2iuQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/880c2a01-00d6-40e6-b599-15124b37fe2e.png",
                "price": 19.95,
                "descZh": "台式炒米粉，以小麦、大豆制成。可能含过敏原：小麦、大豆。",
                "descEn": "Stir-Fried Rice Noodle with Meat Sauce is made with Wheat, Soy. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "c19df6ee-a27b-4b7d-8be9-02925786aa3b",
                "zh": "餛飩湯",
                "en": "Wonton Soup",
                "image": "https://d1w7312wesee68.cloudfront.net/FzrNNuoTB1Ev1K0u46_Aw_f10FwGVz-E8WMvQNAMDHA/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/b1e3dcdf-1207-414f-9803-0eef328d02f1.png",
                "price": 10.95,
                "descZh": "餛飩湯，以小麦、大豆制成。可能含过敏原：小麦、大豆。",
                "descEn": "Wonton Soup is made with Wheat, Soy. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "0af70633-5809-4e8b-862f-a09b31416490",
                "zh": "餛飩麵",
                "en": "Wonton Noodle Soup",
                "image": "https://d1w7312wesee68.cloudfront.net/EwLae2ylul1yQDDwOIcsxC6wnhMP_alX7bSPTVnHw-s/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/0d3835bf-1ddc-4823-8f1c-012ccdac79e9.png",
                "price": 13.5,
                "descZh": "餛飩麵，以小麦、大豆制成。可能含过敏原：小麦、大豆。",
                "descEn": "Wonton Noodle Soup is made with Wheat, Soy. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "99fa08b8-9396-467f-8357-258c6da56658",
                "zh": "沙茶牛/羊炒麵",
                "en": "Satay Fried Noodles with Beef or Lamb",
                "image": "https://d1w7312wesee68.cloudfront.net/pMzL5ENKJ-j45HwbcqZGj-n0Yy2c25g-VblHdiVy9Vk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/c3f0b1f2-24d9-485f-bd8d-ed752984ac37.png",
                "price": 19.95,
                "descZh": "沙茶牛/羊炒麵，以小麦、大豆、牛肉、羊肉制成。可能含过敏原：小麦、大豆。",
                "descEn": "Satay Fried Noodles with Beef or Lamb is made with Wheat, Soy, Beef, Lamb. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "a617ee0c-52ed-49c8-af6a-6ff90d4612d7",
                "zh": "黑椒牛/羊炒麵",
                "en": "Black Pepper Fried Noodles with Beef or Lamb",
                "image": "https://d1w7312wesee68.cloudfront.net/croMnLvk1sNyZdfruzWRz_-oeHZXGihJyqTnLkOOF7Q/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/4b029c4d-3ea7-4540-bb50-bea6f6b2c4c4.png",
                "price": 19.95,
                "descZh": "黑椒牛/羊炒麵，以小麦、大豆、牛肉、羊肉制成。可能含过敏原：小麦、大豆。",
                "descEn": "Black Pepper Fried Noodles with Beef or Lamb is made with Wheat, Soy, Beef, Lamb. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            }
        ]
    },
    {
        "id": "personal-hot-pot",
        "nameZh": "個人火鍋",
        "nameEn": "Personal Hot Pot",
        "icon": "🍲",
        "items": [
            {
                "id": "57cf8b27-02b4-4b24-a0e7-63e10517cef2",
                "zh": "叻沙海陸鍋",
                "en": "Laksa Surf 'N' Turf Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/KqTLDGjaPE1vHWGA6dIltjuMTuOrckhvQVhJyUTalcM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9cc457d5-2ce4-4bc8-8325-c9b95b325210.png",
                "price": 19.95,
                "descZh": "叻沙海陸鍋，以甲壳类、大豆、小麦制成。附白飯與紅/綠茶。可能含过敏原：甲壳类、大豆、小麦。",
                "descEn": "Laksa Surf 'N' Turf Hot Pot is made with Shellfish, Soy, Wheat. Comes with steamed rice and black or green tea。 May contain allergens: Shellfish, Soy, Wheat."
            },
            {
                "id": "b74d7c30-bb60-49af-9dc6-f457f0193f38",
                "zh": "蔬菜豆腐鍋",
                "en": "Vegetable Tofu Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/gC2YK10iwl1yqoRsSfOZNVqs-sqfAisaQPLkysK0osw/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/053daee9-ecab-498c-aea1-584fc18292d6.png",
                "price": 19.95,
                "descZh": "蔬菜豆腐鍋，以大豆、小麦、蔬菜、豆腐制成。附白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Vegetable Tofu Hot Pot is made with Soy, Wheat, Vegetables, Tofu. Comes with steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "a9216296-db60-4a3b-b4d3-e471c07f58de",
                "zh": "香辣魚片鍋",
                "en": "Spicy Fish Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/oBvykWZ47EHbZWxngQ_HSe399ha5DKZysS4yeV6_vzM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/7f498d36-6b06-4361-a7b3-6fe4aad6b56d.png",
                "price": 19.95,
                "descZh": "香辣魚片鍋，以鱼类、大豆、小麦制成。附白飯與紅/綠茶。可能含过敏原：鱼类、大豆、小麦。",
                "descEn": "Spicy Fish Hot Pot is made with Fish, Soy, Wheat. Comes with steamed rice and black or green tea。 May contain allergens: Fish, Soy, Wheat."
            },
            {
                "id": "05c74841-f3ba-494f-93ac-e8819929b0b7",
                "zh": "酸菜白肉鍋",
                "en": "Pickled Cabbage & Sliced Pork Belly Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/DtFsjJSCBwW6Yi-rIc_VBEnr3W43UVC8CmqARWslGcs/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/62349396-88e4-4257-af14-b3794ee60f3d.png",
                "price": 19.95,
                "descZh": "酸菜白肉鍋，以大豆、小麦、猪肉、蔬菜制成。附白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Pickled Cabbage & Sliced Pork Belly Hot Pot is made with Soy, Wheat, Pork, Vegetables. Comes with steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "a7961121-231c-4470-9c55-5471703d4db3",
                "zh": "泡菜鍋",
                "en": "Kimchi Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/-piKZaLIYXqEQcTXX4ahowooGv-Srr0LId1yXct0pgg/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/c0521b99-33e9-4009-9826-936a25c82978.png",
                "price": 19.95,
                "descZh": "泡菜鍋，以大豆、小麦、蔬菜、泡菜制成。附白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Kimchi Hot Pot is made with Soy, Wheat, Vegetables, Kimchi. Comes with steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "3e516a79-ec06-4d8e-93c1-d1db1cb9512f",
                "zh": "番茄鍋",
                "en": "Tomato Hot Pot",
                "image": "",
                "price": 19.95,
                "descZh": "番茄鍋，以大豆、小麦制成。附白飯與紅/綠茶。可能含过敏原：大豆、小麦。",
                "descEn": "Tomato Hot Pot is made with Soy, Wheat. Comes with steamed rice and black or green tea。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "614c9881-b2a5-4662-a270-816c6d199e45",
                "zh": "牛奶海鮮鍋",
                "en": "Milky Seafood Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/nyvrDXu_G4NAlIs5LNK9NwQiZG7OL-Pui51WglKDzj8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/342cf7ce-6b69-4652-b6df-573c2766e213.png",
                "price": 19.95,
                "descZh": "牛奶海鮮鍋，以甲壳类、牛奶、大豆、小麦制成。附白飯與紅/綠茶。可能含过敏原：甲壳类、牛奶、大豆、小麦。",
                "descEn": "Milky Seafood Hot Pot is made with Shellfish, Milk, Soy, Wheat. Comes with steamed rice and black or green tea。 May contain allergens: Shellfish, Milk, Soy, Wheat."
            },
            {
                "id": "c2316338-1df6-4652-9da1-5e4f1b64e28f",
                "zh": "麻辣鍋",
                "en": "Pork Blood & Intestine in Spicy Hot Pot",
                "image": "https://d1w7312wesee68.cloudfront.net/f9xSOxzXfuQHWEjOdqHZe9r1INJLhPLImOQrtjyOFt4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/a0c66da0-3c84-439f-adeb-880bdbe13ac0.png",
                "price": 19.95,
                "descZh": "麻辣鍋，以芝麻、大豆、小麦、猪肉制成。附白飯與紅/綠茶。可能含过敏原：芝麻、大豆、小麦。",
                "descEn": "Pork Blood & Intestine in Spicy Hot Pot is made with Sesame, Soy, Wheat, Pork. Comes with steamed rice and black or green tea。 May contain allergens: Sesame, Soy, Wheat."
            },
            {
                "id": "11f75adf-e78a-419f-86c7-8b0f2c378d36",
                "zh": "酸菜魚肉鍋",
                "en": "Pickled Mustard Greens & Fish Fillet Hot Pot (Spicy)",
                "image": "",
                "price": 19.95,
                "descZh": "酸菜魚肉鍋，以鱼类、大豆、小麦、蔬菜制成。辣 Comes with steamed rice and black or green tea. 附白飯與紅/綠茶。可能含过敏原：鱼类、大豆、小麦。",
                "descEn": "Pickled Mustard Greens & Fish Fillet Hot Pot (Spicy is made with Fish, Soy, Wheat, Vegetables. May contain allergens: Fish。 May contain allergens: Fish, Soy, Wheat."
            }
        ]
    },
    {
        "id": "braised-appetizers",
        "nameZh": "滷味",
        "nameEn": "Braised Appetizers",
        "icon": "🥚",
        "items": [
            {
                "id": "d8be0ac1-441d-4bad-8d85-c0f69cdc2cf1",
                "zh": "滷蛋",
                "en": "Braised Egg",
                "image": "https://d1w7312wesee68.cloudfront.net/RcH-14WPefh1Xq0DbkWo2N2B1mC4lSTY9zhA-63CCRM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/dc0f8c75-0461-48fd-8d02-f0b7050423dc.png",
                "price": 2.5,
                "descZh": "滷蛋，以鸡蛋、大豆、小麦制成。可能含过敏原：鸡蛋、大豆、小麦。",
                "descEn": "Braised Egg is made with Egg, Soy, Wheat. May contain allergens: Egg, Soy, Wheat。 May contain allergens: Egg, Soy, Wheat."
            },
            {
                "id": "4291fda3-23d6-44ef-b414-732c339377cd",
                "zh": "滷大腸",
                "en": "Braised Pork Intestine",
                "image": "https://d1w7312wesee68.cloudfront.net/_NT655WjtU4UOlEaNaTVSk-d6vyDrjI6zhSOE8wWiOo/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9554f730-766d-4ef6-9e75-f8b12885093a.png",
                "price": 7.5,
                "descZh": "滷大腸，以大豆、小麦、猪肉、猪肠制成。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Pork Intestine is made with Soy, Wheat, Pork, Pork Intestine. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "502f4350-c933-4870-bb71-6c91253b5809",
                "zh": "滷豆乾",
                "en": "Braised Pressed Tofu Curd",
                "image": "https://d1w7312wesee68.cloudfront.net/LR16VTfQOVXByA3SVz0XZAQONAlRSYE-_b7itJzLkcU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/055bb941-c0b6-4bb0-8745-b04598a17fc7.png",
                "price": 7.5,
                "descZh": "滷豆乾，以大豆、小麦、豆腐制成。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Pressed Tofu Curd is made with Soy, Wheat, Tofu. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "79bfe14d-26b4-45a8-b2c3-c4b88bbb6a55",
                "zh": "滷牛肚",
                "en": "Braised Beef Tripe",
                "image": "https://d1w7312wesee68.cloudfront.net/qi0M-B42ex0d_caIYiYmqHvgtlqlxriKOFj6zhPCzCM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/35ea4ec3-a7d0-46db-b216-39c462194af4.png",
                "price": 7.5,
                "descZh": "滷牛肚，以大豆、小麦、牛肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Beef Tripe is made with Soy, Wheat, Beef. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "6fa423c7-a3b8-4279-aaf6-f2e3892fb9e9",
                "zh": "滷雞胗",
                "en": "Braised Chicken Gizzard",
                "image": "https://d1w7312wesee68.cloudfront.net/hnRdqwfHDAWb6GlwEKCJ74HgbKAoDAC_nqFt15hDRxs/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8c5ef69d-ccf6-4466-b139-d9a6c76ffb92.png",
                "price": 7.5,
                "descZh": "滷雞胗，以大豆、小麦制成。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Chicken Gizzard is made with Soy, Wheat. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "d6ed596f-cfb3-40d4-bda9-8b23a731afb1",
                "zh": "滷豬耳",
                "en": "Braised Pork Ear",
                "image": "https://d1w7312wesee68.cloudfront.net/1B9RbK_zjm3Xef5AHJoPQQMCelyL6mkGsMBM2f-gze0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/39c8ce57-2204-4e90-ad46-2e36d76bf9e6.png",
                "price": 7.5,
                "descZh": "滷豬耳，以大豆、小麦、猪肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Pork Ear is made with Soy, Wheat, Pork. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "7b6e7bf9-d74b-4eb6-a41c-ba8145f2734b",
                "zh": "滷甜不辣",
                "en": "Braised Fish Cake",
                "image": "https://d1w7312wesee68.cloudfront.net/HxfTCpp9o5x5vT_8Yqzbotrq_UXSoN1mNOeYsBBualE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6b5b3457-dc4e-452f-9e18-2779f57c9f4d.png",
                "price": 7.95,
                "descZh": "滷甜不辣，以鱼类、小麦、大豆制成。可能含过敏原：鱼类、小麦、大豆。",
                "descEn": "Braised Fish Cake is made with Fish, Wheat, Soy. May contain allergens: Fish, Wheat, Soy。 May contain allergens: Fish, Wheat, Soy."
            },
            {
                "id": "4ee09623-0d0b-4303-aba3-36323c6c3ee6",
                "zh": "滷牛腱",
                "en": "Braised Beef Shank",
                "image": "https://d1w7312wesee68.cloudfront.net/BkqzCEj-NlfBGBpj7ZI_INCqOxccM62kl-3n5S_shuw/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9ec50bf2-44a8-4cf2-89d0-3053f91f179a.png",
                "price": 7.95,
                "descZh": "滷牛腱，以大豆、小麦、牛肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Braised Beef Shank is made with Soy, Wheat, Beef. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "c9fbf37e-3ebe-4165-a161-aac87551ea63",
                "zh": "滷味三拼",
                "en": "Braised Appetizer Platter - Choose Any 3",
                "image": "https://d1w7312wesee68.cloudfront.net/IE2hLVhRwnuoYShLScl94T2PsgMYURSUbdqhnBlpJ3s/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/81127124-b2d9-4b25-8a0c-32a1c7c31070.png",
                "price": 18.95,
                "descZh": "滷味三拼，以牛奶、大豆、小麦制成。可能含过敏原：牛奶、大豆、小麦。",
                "descEn": "Braised Appetizer Platter - Choose Any 3 is made with Milk, Soy, Wheat. May contain allergens: Milk, Soy, Wheat。 May contain allergens: Milk, Soy, Wheat."
            }
        ]
    },
    {
        "id": "snacks",
        "nameZh": "點心",
        "nameEn": "Snacks",
        "icon": "🥟",
        "items": [
            {
                "id": "055820d9-44b0-480d-b099-bae4aef93012",
                "zh": "燙青菜",
                "en": "Boiled Vegetables with Meat Sauce",
                "image": "https://d1w7312wesee68.cloudfront.net/B0ylY248Jy0YxlyMKizOl3W9Yzk0woxLTuU0S1s7uiY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/42811df6-01f7-4e6c-9100-15724469398a.png",
                "price": 10.5,
                "descZh": "燙青菜，以蔬菜制成。",
                "descEn": "Boiled Vegetables with Meat Sauce is made with Vegetables."
            },
            {
                "id": "a0a87d81-d34d-495b-b0c1-3d58f6b75402",
                "zh": "薯條",
                "en": "Fries",
                "image": "https://d1w7312wesee68.cloudfront.net/551lkvciKhAHk2j6NA9l-V8d-VXKYdl5FO7RrEZGAOI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/1943c4b6-2e63-4331-b269-561a956a97f3.png",
                "price": 7.95,
                "descZh": "薯條，以马铃薯制成。",
                "descEn": "Fries is made with Potato."
            },
            {
                "id": "ba270876-980a-49ae-a18e-5f7e648c2f26",
                "zh": "炸甜不辣",
                "en": "Deep Fried Fish Cake",
                "image": "https://d1w7312wesee68.cloudfront.net/HrSCgKkJJD4lA2uKKExm-W5PO3ZrqgFptntaKmzHrUM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e8addfe1-9668-4acd-a980-75f031f2f5d7.png",
                "price": 8.95,
                "descZh": "炸甜不辣，以鱼类、小麦制成。可能含过敏原：鱼类、小麦。",
                "descEn": "Deep Fried Fish Cake is made with Fish, Wheat. May contain allergens: Fish, Wheat。 May contain allergens: Fish, Wheat."
            },
            {
                "id": "b5b9a112-5168-4b7d-b79e-bd34077d4e49",
                "zh": "炸豆腐",
                "en": "Deep Fried Salty Tofu",
                "image": "https://d1w7312wesee68.cloudfront.net/vWOaqujXWh2Tfx8BcZnBGyvUtB_4cRnmRKdTfHgs1xk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/79b73a75-1fd1-4338-88f3-3f0af12ea757.png",
                "price": 8.95,
                "descZh": "炸豆腐，以小麦、大豆、豆腐制成。可能含过敏原：小麦、大豆。",
                "descEn": "Deep Fried Salty Tofu is made with Wheat, Soy, Tofu. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "9dfbe040-6cc6-4737-a7c0-0d667d43e163",
                "zh": "紅油炒手",
                "en": "Wontons in Chili Sauce",
                "image": "https://d1w7312wesee68.cloudfront.net/EVRi5DjgPgkEdMO_7T04dmcj9wms_IjoIvROyhmWjvY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/62e87c04-3974-49c7-9700-515825bb0302.png",
                "price": 10.5,
                "descZh": "紅油炒手，以小麦、大豆制成。可能含过敏原：小麦、大豆。",
                "descEn": "Wontons in Chili Sauce is made with Wheat, Soy. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "5722fbf7-cf12-4b7f-82cb-58a8718922c1",
                "zh": "高麗菜豬肉水餃",
                "en": "Pork & Cabbage Dumplings",
                "image": "https://d1w7312wesee68.cloudfront.net/iHS7acmMH-2k4iRs_1iZ6ew6cPQz_fEj2H6HtqBjybs/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2ea0afe6-2437-4092-9d59-9c5c0e89bd38.png",
                "price": 11.5,
                "descZh": "高麗菜豬肉水餃，以小麦、大豆、猪肉、蔬菜制成。可能含过敏原：小麦、大豆。",
                "descEn": "Pork & Cabbage Dumplings is made with Wheat, Soy, Pork, Vegetables. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "5eea7f86-4b9c-4d27-bc9c-366333b5d485",
                "zh": "大餅夾牛肉",
                "en": "Five-Spice Beef in Chinese Pancake",
                "image": "https://d1w7312wesee68.cloudfront.net/qMzJNmnP2w3aSEbHMsGJ3owYQDs3zNML3y0gWSgmFfI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8c042933-ad24-4f51-92ac-516d18948ce4.png",
                "price": 9.95,
                "descZh": "大餅夾牛肉，以小麦、大豆、牛肉制成。可能含过敏原：小麦、大豆。",
                "descEn": "Five-Spice Beef in Chinese Pancake is made with Wheat, Soy, Beef. May contain allergens: Wheat, Soy。 May contain allergens: Wheat, Soy."
            },
            {
                "id": "b1eae488-d7c0-4be6-86a8-e36d0611f532",
                "zh": "原味蛋餅",
                "en": "Original Taiwanese Egg Crepe",
                "image": "https://d1w7312wesee68.cloudfront.net/ESc9jxfcNLK6Wk_EFXotQFMEwkM2lrPCICVwRemhEmc/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/05526598-e77f-438e-8538-d1d23e6ce059.png",
                "price": 8.5,
                "descZh": "原味蛋餅，以鸡蛋、小麦、大豆制成。可能含过敏原：鸡蛋、小麦、大豆。",
                "descEn": "Original Taiwanese Egg Crepe is made with Egg, Wheat, Soy. May contain allergens: Egg, Wheat, Soy。 May contain allergens: Egg, Wheat, Soy."
            },
            {
                "id": "04bc270e-002c-474d-9c64-2710c53f9a65",
                "zh": "章魚燒",
                "en": "Takoyaki",
                "image": "https://d1w7312wesee68.cloudfront.net/ebil7udjPqx9u0k_x7MYl_1OS-5gG6tFQn9jN14YmpM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/0ed7a54c-995f-459a-b7ed-6843fc8a8e0b.png",
                "price": 7.95,
                "descZh": "章魚燒，以甲壳类、鱼类、小麦制成。可能含过敏原：甲壳类、鱼类、小麦。",
                "descEn": "Takoyaki is made with Shellfish, Fish, Wheat. May contain allergens: Shellfish, Fish, Wheat。 May contain allergens: Shellfish, Fish, Wheat."
            },
            {
                "id": "e952fc80-c05c-44cd-a7df-dfe2174649a2",
                "zh": "玉米蛋餅",
                "en": "Corn Taiwanese Egg Crepe",
                "image": "https://d1w7312wesee68.cloudfront.net/eNK4N3YhfMwun4TnCdLfldJ70XDaMa7HJMpZE6s7i3c/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/4d3c17a4-143f-4b87-b029-a732f33b08b7.png",
                "price": 8.95,
                "descZh": "玉米蛋餅，以鸡蛋、小麦、大豆制成。可能含过敏原：鸡蛋、小麦、大豆。",
                "descEn": "Corn Taiwanese Egg Crepe is made with Egg, Wheat, Soy. May contain allergens: Egg, Wheat, Soy。 May contain allergens: Egg, Wheat, Soy."
            },
            {
                "id": "619fd638-b927-45ec-971b-c4de3b02a15c",
                "zh": "肉鬆蛋餅",
                "en": "Meat Floss Taiwanese Egg Crepe",
                "image": "https://d1w7312wesee68.cloudfront.net/3b063dt1z1ZeCNgJhiv0C2XQmEu5u1yGMKkB7RwyzvE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2b876b2e-184b-4c15-a2af-5279229dc8c3.png",
                "price": 8.95,
                "descZh": "肉鬆蛋餅，以鸡蛋、小麦、大豆、猪肉制成。可能含过敏原：鸡蛋、小麦、大豆。",
                "descEn": "Meat Floss Taiwanese Egg Crepe is made with Egg, Wheat, Soy, Pork. May contain allergens: Egg, Wheat, Soy。 May contain allergens: Egg, Wheat, Soy."
            }
        ]
    },
    {
        "id": "toast-and-sandwiches",
        "nameZh": "吐司 / 三明治",
        "nameEn": "Toast & Sandwiches",
        "icon": "🥪",
        "items": [
            {
                "id": "e3c6127d-dc71-418e-ac79-f75d8ef952f6",
                "zh": "煉奶吐司",
                "en": "Condensed Milk Toast",
                "image": "https://d1w7312wesee68.cloudfront.net/D0YeOiCNwHo__AFYP1-syO5Y7H1XnJNEWGK_qbGO_xg/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/7d670504-eab2-4eb1-9dcd-804329c58d2b.png",
                "price": 6.95,
                "descZh": "煉奶吐司，以牛奶、小麦制成。可能含过敏原：牛奶、小麦。",
                "descEn": "Condensed Milk Toast is made with Milk, Wheat. May contain allergens: Milk, Wheat。 May contain allergens: Milk, Wheat."
            },
            {
                "id": "37703b12-63dd-4cfe-9d77-5650e74b863f",
                "zh": "奶酥厚片",
                "en": "Sweet Butter Toast",
                "image": "https://d1w7312wesee68.cloudfront.net/lzW7oZBbw7HYhqbL_5u6P-X6IhBKHCM09KSaMHzHlcA/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/eb92c83e-032e-4a32-a7a2-655dc055cc93.png",
                "price": 6.95,
                "descZh": "奶酥厚片，以牛奶、小麦制成。可能含过敏原：牛奶、小麦。",
                "descEn": "Sweet Butter Toast is made with Milk, Wheat. May contain allergens: Milk, Wheat。 May contain allergens: Milk, Wheat."
            },
            {
                "id": "d56b5c04-51b0-41b1-a35f-39fbd24cda7e",
                "zh": "榛果巧克力吐司",
                "en": "Hazelnut Chocolate Toast",
                "image": "https://d1w7312wesee68.cloudfront.net/ZycbhR4V-J_yIlNde5bOn1kXMdvHs9jpaE_blDG6hvE/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/ba331939-cc0b-4ca6-a2a9-f657a24e6c04.png",
                "price": 6.95,
                "descZh": "榛果巧克力吐司，以榛果、小麦、巧克力制成。可能含过敏原：榛果、小麦。",
                "descEn": "Hazelnut Chocolate Toast is made with Hazelnut, Wheat, Chocolate. May contain allergens: Tree Nuts, Wheat。 May contain allergens: Hazelnut, Wheat."
            },
            {
                "id": "d4e709cd-6e29-4ae8-9675-902b52537ebf",
                "zh": "火腿蛋三明治附薯條",
                "en": "Ham & Egg Sandwich with Fries",
                "image": "https://d1w7312wesee68.cloudfront.net/z9_883i0yJf78NDWmaKKj_s_5MUsvRtbp9wFKGjD29Y/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e60b2824-b378-4083-aab5-5cf322bed47b.png",
                "price": 10.95,
                "descZh": "火腿蛋三明治附薯條，以鸡蛋、小麦、猪肉、马铃薯制成。可能含过敏原：鸡蛋、小麦。",
                "descEn": "Ham & Egg Sandwich with Fries is made with Egg, Wheat, Pork, Potato. May contain allergens: Egg, Wheat。 May contain allergens: Egg, Wheat."
            },
            {
                "id": "ab05f4db-017e-4e38-91cf-2825076cbf80",
                "zh": "豬排三明治附薯條",
                "en": "Japanese Pork Chop Sandwich with Fries",
                "image": "https://d1w7312wesee68.cloudfront.net/T0alBVB0jnd3e328hAIZQik4qVDbr2OtpCs0c3srkz8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/0dde797e-1404-45b8-b68d-3cbe8c38a6c0.png",
                "price": 12.95,
                "descZh": "豬排三明治附薯條，以小麦、猪肉、马铃薯制成。可能含过敏原：小麦。",
                "descEn": "Japanese Pork Chop Sandwich with Fries is made with Wheat, Pork, Potato. May contain allergens: Wheat。 May contain allergens: Wheat."
            },
            {
                "id": "3410ab9e-0753-4e8f-99c5-db12810b98b0",
                "zh": "總匯三明治附薯條",
                "en": "House Special Sandwich with Fries",
                "image": "https://d1w7312wesee68.cloudfront.net/Jur8qu4tL5qfgu8M2PgjxtTEgiByP5hgnAyQ3bgI1Po/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/60ad4a8c-9a4c-44b8-9c8a-2009fa11d0f3.png",
                "price": 15.5,
                "descZh": "總匯三明治附薯條，以小麦、马铃薯制成。可能含过敏原：小麦。",
                "descEn": "House Special Sandwich with Fries is made with Wheat, Potato. May contain allergens: Wheat。 May contain allergens: Wheat."
            }
        ]
    },
    {
        "id": "bento",
        "nameZh": "便当",
        "nameEn": "Bento",
        "icon": "🍱",
        "items": [
            {
                "id": "cdd65be3-fc55-4fa2-8e71-7956a392b562",
                "zh": "雞腿便當",
                "en": "Peppery Chicken Leg Bento",
                "image": "https://d1w7312wesee68.cloudfront.net/ZSlqg_siF5oYW35o917pJqTyW5oNdQlFykHBL4vxXtU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/552d7c46-f038-4e6d-a861-999629c7a5f2.png",
                "price": 16.95,
                "descZh": "雞腿便當，以大豆、小麦、鸡肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Peppery Chicken Leg Bento is made with Soy, Wheat, Chicken. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "6a13f6ce-7ad7-4d85-8791-f011a4843b13",
                "zh": "三杯雞便當",
                "en": "Three Sauce Chicken Bento",
                "image": "https://d1w7312wesee68.cloudfront.net/0k8sWLCCP7tYYappRJMVU8XbvSi3Ect-NOjoXhDhuN4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/a6ceeafe-9ff2-4f89-8f11-834d27fe5408.png",
                "price": 16.95,
                "descZh": "三杯雞便當，以大豆、小麦、鸡肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Three Sauce Chicken Bento is made with Soy, Wheat, Chicken. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "88823371-39a1-44f8-b268-4dbac4f189d8",
                "zh": "台式香腸便當",
                "en": "Taiwanese Sausage Bento",
                "image": "https://d1w7312wesee68.cloudfront.net/xgocYmWlyMjQ6QdUCizqq39b-qvMjQoihZarIVANIis/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/80b643b3-7cca-4b59-9277-62cc1374e00a.png",
                "price": 16.95,
                "descZh": "台式香腸便當，以大豆、小麦、猪肉、猪肠制成。可能含过敏原：大豆、小麦。",
                "descEn": "Taiwanese Sausage Bento is made with Soy, Wheat, Pork, Pork Intestine. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "0d23fe35-c302-42a1-b1db-75a1bdaea6f3",
                "zh": "控肉便當",
                "en": "Marinated Pork Belly Bento",
                "image": "https://d1w7312wesee68.cloudfront.net/isGLIU1LsM7mU9hTjJ1Ym4s-Qgr4Eq5N_A7wpUkv5_g/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/a082e9de-6799-4b96-92c6-f23229e40414.png",
                "price": 16.95,
                "descZh": "控肉便當，以大豆、小麦、猪肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Marinated Pork Belly Bento is made with Soy, Wheat, Pork. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            },
            {
                "id": "a49fd1a9-e428-4839-94a1-b7bb840634ce",
                "zh": "滷排骨便當",
                "en": "Marinated Pork Chop Bento",
                "image": "https://d1w7312wesee68.cloudfront.net/Y8kYKBJSif2G1AEOeppESrliSk4kW2doWVvPvDiKCGY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/5266ca30-23aa-4cfa-a0cd-14b1a648c223.png",
                "price": 16.95,
                "descZh": "滷排骨便當，以大豆、小麦、猪肉制成。可能含过敏原：大豆、小麦。",
                "descEn": "Marinated Pork Chop Bento is made with Soy, Wheat, Pork. May contain allergens: Soy, Wheat。 May contain allergens: Soy, Wheat."
            }
        ]
    }
];
