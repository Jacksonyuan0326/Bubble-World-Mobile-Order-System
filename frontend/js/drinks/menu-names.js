const DRINK_MENUS = [
    {
        "id": "seasonal-specials",
        "nameZh": "季節限定",
        "nameEn": "Seasonal Specials",
        "icon": "🎃",
        "items": [
            {
                "id": "e961f639-e87f-41b8-8d98-97ef87c8055b",
                "zh": "血腥史瑞克",
                "en": "Bloody Shrek",
                "image": "https://d1w7312wesee68.cloudfront.net/OM8L81QlzD6cVfIJe1HamW5xyNeNcqx8-L0uCFJ5o7g/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-355075000000000000/menu/items/1/item-1800000001222003731_1792388644.jpg",
                "price": 6.99,
                "descZh": "血腥史瑞克为店内特调。",
                "descEn": "Bloody Shrek is a house specialty."
            },
            {
                "id": "091d9005-6f25-41c1-bd27-7228db49cd4e",
                "zh": "小鬼當家",
                "en": "Ghost in the House",
                "image": "https://d1w7312wesee68.cloudfront.net/3LnTRs3JhQGJvRDmLCX0tp2S1JrikMYyWWuR_l7ZBGw/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-355075000000000000/menu/items/3/item-1800000001222006743_1792388814.jpg",
                "price": 6.99,
                "descZh": "小鬼當家为店内特调。",
                "descEn": "Ghost in the House is a house specialty."
            }
        ]
    },
    {
        "id": "pure-brewed-tea",
        "nameZh": "純茶",
        "nameEn": "Pure Brewed Tea",
        "icon": "🍵",
        "items": [
            {
                "id": "0d1474fb-2b10-4351-9a82-5d829e5a4153",
                "zh": "茉香綠茶",
                "en": "Jasmine Green Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/CiCG1etIeW1gk8hjBesXkwZpGjK3-4Vj8_RIKX0PM7I/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/958402be-2727-4e7b-a114-027ccf73fbd9.png",
                "price": 5.25,
                "descZh": "茉香綠茶，以绿茶制成。",
                "descEn": "Jasmine Green Tea is made with Green Tea."
            },
            {
                "id": "af406d13-26c4-4ec8-bac1-dbda97ca57fc",
                "zh": "錫蘭紅茶",
                "en": "Ceylon Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/yo8-BHG6n8QDr_QYcHvstdSqii0AHyr39HLD0rejyT8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2933c2dc-a2e2-42d0-9cb9-0e1e91b13d3a.png",
                "price": 5.25,
                "descZh": "錫蘭紅茶，以红茶制成。",
                "descEn": "Ceylon Black Tea is made with Black Tea."
            },
            {
                "id": "d9ade553-7923-4475-9d52-0cc2dbc924c1",
                "zh": "檸檬紅茶",
                "en": "Lemon Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/VwDUZlS9pZ6dyrvHBtned5GRlv99oQMRmH4n7NZpP7s/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/87d11bba-353e-40b8-b951-3858b7f1caf4.png",
                "price": 5.5,
                "descZh": "檸檬紅茶，以红茶、柠檬制成。",
                "descEn": "Lemon Black Tea is made with Black Tea, Lemon."
            },
            {
                "id": "70261e3b-947c-437f-8445-f96fe7973ad5",
                "zh": "檸檬綠茶",
                "en": "Lemon Green Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/lSkWJ0kUApGxn5AbTsks3QyhddrAaRXfHfyMa6I37Dw/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/644f5674-b0c9-4449-bbb4-f7d895cb1a08.png",
                "price": 5.5,
                "descZh": "檸檬綠茶，以绿茶、柠檬制成。",
                "descEn": "Lemon Green Tea is made with Green Tea, Lemon."
            },
            {
                "id": "82672ae4-009e-4c2d-9280-76373cc5114a",
                "zh": "蜂蜜紅茶",
                "en": "Honey Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/v7XflE7vBqeJPaHH_C0c6n5YwgcxDZGOsKAeBDnW8SU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/267ad687-f53f-4313-8fb9-8eb2ba03dfa5.png",
                "price": 5.5,
                "descZh": "蜂蜜紅茶，以红茶、蜂蜜制成。",
                "descEn": "Honey Black Tea is made with Black Tea, Honey."
            },
            {
                "id": "df5cdf2c-0a5f-4355-83bd-dd9792b2f4c8",
                "zh": "蜂蜜綠茶",
                "en": "Honey Green Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/FIOUwYnB3-OH2cprWQfxTKvc37zxGWkY7CSXHOZV4mY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/149e5341-d649-4c3c-af78-ecb85b1fa45b.png",
                "price": 5.5,
                "descZh": "蜂蜜綠茶，以绿茶、蜂蜜制成。",
                "descEn": "Honey Green Tea is made with Green Tea, Honey."
            },
            {
                "id": "78bdb7de-e05d-41f8-8f79-b8dec2bd305e",
                "zh": "蜂蜜檸檬紅茶",
                "en": "Honey Lemon Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/fqSsX1SMV_XGIKVexSc1ZV5A9Gc-m6LVww5CtXRw1-g/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/99369d84-ec5e-478e-86d9-bf3a49f6a505.png",
                "price": 5.5,
                "descZh": "蜂蜜檸檬紅茶，以红茶、蜂蜜、柠檬制成。",
                "descEn": "Honey Lemon Black Tea is made with Black Tea, Honey, Lemon."
            },
            {
                "id": "fc6d4d3b-b3c7-496d-8a0e-2ff85690f0b1",
                "zh": "蜂蜜檸檬綠茶",
                "en": "Honey Lemon Green Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/KjgASP2pzgNdP9JdJzKkQVgsyj8sTUhmMK0G8Kk41XM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/22fef457-12e3-47e7-9051-dab0fa1b7d38.png",
                "price": 5.5,
                "descZh": "蜂蜜檸檬綠茶，以绿茶、蜂蜜、柠檬制成。",
                "descEn": "Honey Lemon Green Tea is made with Green Tea, Honey, Lemon."
            },
            {
                "id": "2448e009-6d5a-4578-86a7-9eeaa0519ee6",
                "zh": "蜂蜜菊花茶",
                "en": "Honey Chrysanthemum Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/cC4rFHC9K6NTt4626h5RqeX6jW94SrjToLUDrELfPCk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/df32c984-ea07-4fe7-b018-d65af82aa3dd.png",
                "price": 5.5,
                "descZh": "蜂蜜菊花茶，以茶、蜂蜜、菊花制成。",
                "descEn": "Honey Chrysanthemum Tea is made with Tea, Honey, Chrysanthemum."
            },
            {
                "id": "eece159e-9520-42f6-840d-58c87c798590",
                "zh": "桂圓蜜茶",
                "en": "Honey Logan Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/fwXm_5AsUSqlRUIz88LslWCgziD-0x1Fxz7GfzEwIMU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/375be375-e85d-41d9-80f3-7e4d856c6171.png",
                "price": 5.5,
                "descZh": "桂圓蜜茶，以茶、蜂蜜、桂圆制成。",
                "descEn": "Honey Logan Tea is made with Tea, Honey, Longan."
            },
            {
                "id": "60979ab6-2987-447a-9890-7f6087477e76",
                "zh": "養樂多綠茶",
                "en": "Calpico Green Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/XzzDySoncViPUztTEEg0U-8hmMyU-Bu6rggOo93p6Uo/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/403dc683-2b01-4f27-b47c-8131208c0f26.png",
                "price": 5.5,
                "descZh": "養樂多綠茶，以牛奶、绿茶、养乐多制成。可能含过敏原：牛奶。",
                "descEn": "Calpico Green Tea is made with Milk, Green Tea, Calpico. May contain allergens: Milk。 May contain allergens: Milk."
            }
        ]
    },
    {
        "id": "milk-tea-and-coffee",
        "nameZh": "奶茶 & 咖啡",
        "nameEn": "Milk Tea & Coffee",
        "icon": "🧋",
        "items": [
            {
                "id": "1cc5ed60-3995-44ee-a01e-9a4c08c016af",
                "zh": "奶茶",
                "en": "Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/yMbj0WZoDQAA8LVVJmtiY5F8IvrTBvlUxrd9vrMS-Ok/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/fdf4d288-3652-4895-ae8e-becfa96908cd.png",
                "price": 5.25,
                "descZh": "奶茶，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Milk Tea is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "520b279a-1004-4e30-a838-a3fd8a3eb0ee",
                "zh": "綠奶茶",
                "en": "Green Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/rz0t6YXcBLw1JW_FDX1pKiqgEWyw5elBjMiduB0kRjQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/33526518-3f94-4f41-a798-10a2d3cea329.png",
                "price": 5.25,
                "descZh": "綠奶茶，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Green Milk Tea is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "99301d51-21d2-446a-8408-530821568dbf",
                "zh": "蜂蜜奶茶",
                "en": "Honey Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/hWYmGNt2DKqbvFwllv4nRa29X8nD3kPG62k4wr1muY8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/03f89b39-ee22-4747-bfd3-08fb4473bfb9.png",
                "price": 5.25,
                "descZh": "蜂蜜奶茶，以牛奶、茶、蜂蜜制成。可能含过敏原：牛奶。",
                "descEn": "Honey Milk Tea is made with Milk, Tea, Honey. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "19a1a62c-0d01-4d01-b18f-e41dd5d36eea",
                "zh": "蜂蜜綠奶茶",
                "en": "Honey Green Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/H7iikFwq6rTabC9jpTl7yiEg5jvB3RUEh8OoEmVj0cc/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/7f3343aa-bd92-413e-9649-f85298af1cb3.png",
                "price": 5.25,
                "descZh": "蜂蜜綠奶茶，以牛奶、茶、蜂蜜制成。可能含过敏原：牛奶。",
                "descEn": "Honey Green Milk Tea is made with Milk, Tea, Honey. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "dfd7e2d5-b63b-4fee-a8eb-382416520898",
                "zh": "杏仁奶茶",
                "en": "Almond Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/bn8Mb080wu-bpyyTe4XdQUZZkNDlIeKIey6Z_Z2BfSk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/ea6be263-38c0-4947-879b-14a957ba4b94.png",
                "price": 5.25,
                "descZh": "杏仁奶茶，以杏仁、牛奶、茶制成。可能含过敏原：杏仁、牛奶。",
                "descEn": "Almond Milk Tea is made with Almond, Milk, Tea. May contain allergens: Tree Nuts, Milk。 May contain allergens: Almond, Milk."
            },
            {
                "id": "596b6b52-2fb3-47c7-80b6-00a950ec1359",
                "zh": "椰香奶茶",
                "en": "Coconut Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/2iPQnxvAqV0INwriziaLTe2A9Niezy6Pgc0WZYAymoQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/b854a0a6-e6eb-4886-a06f-90ce46ee8a15.png",
                "price": 5.25,
                "descZh": "椰香奶茶，以牛奶、茶、椰子制成。可能含过敏原：牛奶。",
                "descEn": "Coconut Milk Tea is made with Milk, Tea, Coconut. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "b3e5177e-7f26-4f69-bc9e-5965a0b3c2dc",
                "zh": "芋頭奶茶",
                "en": "Taro Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/pQBJ6jAFjfxQbxvHx-Jge-8DpWVY6I0fTCgYrmLRuAk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2767fc9f-4a6b-4fe0-9d35-442dbcc7782e.png",
                "price": 5.5,
                "descZh": "芋頭奶茶，以牛奶、茶、芋头制成。可能含过敏原：牛奶。",
                "descEn": "Taro Milk Tea is made with Milk, Tea, Taro. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "145a647e-270d-4796-a49c-398e70e6b2a2",
                "zh": "香瓜奶茶",
                "en": "Honeydew Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/YtUZn_W_98yr7PzYHUOPXWJv13uvXaIgYTxCH20kpwc/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/15b34386-3dd4-4bf1-afb6-75f7f0b682e0.png",
                "price": 5.5,
                "descZh": "香瓜奶茶，以牛奶、茶、蜂蜜制成。可能含过敏原：牛奶。",
                "descEn": "Honeydew Milk Tea is made with Milk, Tea, Honey. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "cccd0e45-5103-41ec-97a2-5afd063c9b04",
                "zh": "榛果奶茶",
                "en": "Hazelnut Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/ppHMEw77AEyE2Y042Smn_JrTGWGhKkD4o7PwBm3jkYM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/d095222e-d4c5-4356-af1a-020a569e8a0e.png",
                "price": 5.5,
                "descZh": "榛果奶茶，以榛果、牛奶、茶制成。可能含过敏原：榛果、牛奶。",
                "descEn": "Hazelnut Milk Tea is made with Hazelnut, Milk, Tea. May contain allergens: Tree Nuts, Milk。 May contain allergens: Hazelnut, Milk."
            },
            {
                "id": "6619f8b8-2a1d-4f18-a1d7-7fa0d66dba98",
                "zh": "胚芽奶茶",
                "en": "Malt Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/TDQ4QvdMiNRHY-6QLcsN92AdPTOwOOiKVEgLzlFEi2w/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/53193635-9bbb-4971-8e51-4dc612ff83ed.png",
                "price": 5.75,
                "descZh": "胚芽奶茶，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Malt Milk Tea is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "9be7aa83-a8c4-4343-a7a2-1fd3a9c93f55",
                "zh": "巧克力奶茶",
                "en": "Chocolate Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/g98kQW7TwnhmsUR7YQ-F2BXLzp9OQZBj-8uNW7QouD0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8b380596-a6f2-480f-9698-fea15e2b2ff1.png",
                "price": 5.5,
                "descZh": "巧克力奶茶，以牛奶、茶、巧克力制成。可能含过敏原：牛奶。",
                "descEn": "Chocolate Milk Tea is made with Milk, Tea, Chocolate. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "168b58f2-3c19-49a0-898c-7ccf68b79e6f",
                "zh": "北海道奶茶",
                "en": "Hokkaido Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/pXS_yZN-Y8NfGwcbVRL4SkC15RbHspPiPgq4U1lVds8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/7d4219ad-88ed-432e-9a94-a608482743d5.png",
                "price": 5.5,
                "descZh": "北海道奶茶，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Hokkaido Milk Tea is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "23de0fad-7fac-4f74-80c6-f58117eefe77",
                "zh": "沖繩布丁奶茶",
                "en": "Okinawa Pudding Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/eo3W0hNwd1JExMPY0BgKWsASSs9hnJ9-QK3n7d8uAcU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/b5c11492-beab-4e1d-9ba1-11650e64daa0.png",
                "price": 5.5,
                "descZh": "沖繩布丁奶茶，以牛奶、茶、布丁制成。可能含过敏原：牛奶。",
                "descEn": "Okinawa Pudding Milk Tea is made with Milk, Tea, Pudding. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "e8fcd9ed-eefa-484e-9cb7-b61d67942a9b",
                "zh": "鴛鴦奶茶",
                "en": "HK Coffee Tea with Milk",
                "image": "https://d1w7312wesee68.cloudfront.net/AzWukkpyqwlINaMJNnf4GQ0HYucwvP4MuFnu85qcU5A/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/860372c1-e5eb-4635-ab72-8824e0eb213d.png",
                "price": 5.25,
                "descZh": "鴛鴦奶茶，以牛奶、茶、咖啡制成。可能含过敏原：牛奶。",
                "descEn": "HK Coffee Tea with Milk is made with Milk, Tea, Coffee. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "c0be66ac-4443-43d3-b6d5-fcc27d3b5815",
                "zh": "咖啡奶茶",
                "en": "Coffee with Milk",
                "image": "https://d1w7312wesee68.cloudfront.net/w2q0XQkj0-Kl3o-SDd8SkV9HiYMFSX4731OF_lbomb8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e31cd52a-80f8-456b-9b00-02a5615d543a.png",
                "price": 5.25,
                "descZh": "咖啡奶茶，以牛奶、茶、咖啡制成。可能含过敏原：牛奶。",
                "descEn": "Coffee with Milk is made with Milk, Tea, Coffee. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "1f7cc291-c489-4448-809c-818d090d4596",
                "zh": "摩卡咖啡",
                "en": "Mocha Chocolate",
                "image": "https://d1w7312wesee68.cloudfront.net/m_FMxeCYpM80EjdutESAoM92MClN8GtoREGrjp3Ke2s/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/38189678-1b48-4c09-b20d-d075781f6ce9.png",
                "price": 5.5,
                "descZh": "摩卡咖啡，以牛奶、巧克力、咖啡制成。可能含过敏原：牛奶。",
                "descEn": "Mocha Chocolate is made with Milk, Chocolate, Coffee. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "580e5c25-8dcf-42bb-992e-f3a81fc39193",
                "zh": "白巧克力摩卡咖啡",
                "en": "White Chocolate Mocha",
                "image": "https://d1w7312wesee68.cloudfront.net/-WZXLWhTa7J1sN9q3E1-L0g_KdwCLk4u9VpbSn7Aynk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/fc5b6146-c145-4b79-81de-8a57e2e0b3c6.png",
                "price": 5.5,
                "descZh": "白巧克力摩卡咖啡，以牛奶、巧克力、咖啡制成。可能含过敏原：牛奶。",
                "descEn": "White Chocolate Mocha is made with Milk, Chocolate, Coffee. May contain allergens: Milk。 May contain allergens: Milk."
            }
        ]
    },
    {
        "id": "fruity",
        "nameZh": "水果口味",
        "nameEn": "Fruity",
        "icon": "🍓",
        "items": [
            {
                "id": "675c3659-8863-4b9e-8797-34c848788779",
                "zh": "草莓",
                "en": "Strawberry",
                "image": "https://d1w7312wesee68.cloudfront.net/ULFBy3oVRjPS8Qvofv3lENmesD2Z9MWuEiBbxqsrfy0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/986edaa0-bf61-485d-b07e-3136860b4e10.png",
                "price": 5.25,
                "descZh": "草莓，以水果、茶制成。",
                "descEn": "Strawberry is made with Fruit, Tea."
            },
            {
                "id": "67bed7c7-1a58-4583-9f61-f925b2e5929d",
                "zh": "芒果",
                "en": "Mango",
                "image": "https://d1w7312wesee68.cloudfront.net/gfpUoM5Q1KLY5t-ckM8ltr4AhVV_lLfOuP4pey-IA2M/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2edae3e6-1ab4-4350-8ca8-8a11dbdbda28.png",
                "price": 5.25,
                "descZh": "芒果，以水果、茶制成。",
                "descEn": "Mango is made with Fruit, Tea."
            },
            {
                "id": "5b15a141-518c-4c63-b8ed-9a4f1f05c2cf",
                "zh": "百香果",
                "en": "Passion Fruit",
                "image": "https://d1w7312wesee68.cloudfront.net/JwFfU2y4FaMKtp5OidkVskvwfPlJ92Wu7aYsOu8FGSs/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/30e0111b-5073-4ba4-a6a9-1d2b3d963d53.png",
                "price": 5.25,
                "descZh": "百香果，以水果、茶制成。",
                "descEn": "Passion Fruit is made with Fruit, Tea."
            },
            {
                "id": "059fbb0e-1819-4417-be85-ebfdafe81289",
                "zh": "青蘋果",
                "en": "Green Apple",
                "image": "https://d1w7312wesee68.cloudfront.net/AoOWc9QX-O2TLqtG7JQ2e_9A8oxtSNomkYIsJdKt-RU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/cc22886f-d0c2-43fa-b8cb-cb285c82abb2.png",
                "price": 5.25,
                "descZh": "青蘋果，以水果、茶制成。",
                "descEn": "Green Apple is made with Fruit, Tea."
            },
            {
                "id": "fef04a4f-487b-43ae-946e-68942bb6ba6d",
                "zh": "水蜜桃",
                "en": "Peach",
                "image": "https://d1w7312wesee68.cloudfront.net/ZWwNGkuXXwPn0v-ti2iyHBb-TlSOYGX_hN8sGdpFWk0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/59760c8f-888d-4db3-8341-a88e315cb1b8.png",
                "price": 5.25,
                "descZh": "水蜜桃，以水果、茶制成。",
                "descEn": "Peach is made with Fruit, Tea."
            },
            {
                "id": "83b3eebd-af51-472f-a1de-5d4258a35ca7",
                "zh": "荔枝",
                "en": "Lychee",
                "image": "https://d1w7312wesee68.cloudfront.net/DIK1g0GJeCjyhoJypelLV0poyGHDNE7F8XgqnSzkL5I/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/23b762d5-66bc-4215-a23a-aff8ba7df878.png",
                "price": 5.25,
                "descZh": "荔枝，以水果、茶制成。",
                "descEn": "Lychee is made with Fruit, Tea."
            }
        ]
    },
    {
        "id": "fresh-fruit",
        "nameZh": "新鮮水果",
        "nameEn": "Fresh Fruit",
        "icon": "🥝",
        "items": [
            {
                "id": "45320619-17ef-455d-bbc5-b4adcd902c09",
                "zh": "西瓜",
                "en": "Watermelon",
                "image": "https://d1w7312wesee68.cloudfront.net/IpdkQhdbGS4L3b6R-VMWFHV0-PfHuIzsfxsCjGsNo1U/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e94583b7-7fcc-4095-b6dd-4a3e8b17462b.png",
                "price": 5.25,
                "descZh": "西瓜，以水果制成。",
                "descEn": "Watermelon is made with Fruit."
            },
            {
                "id": "acdf7a04-ef6a-4c39-a402-07ef027b6ff9",
                "zh": "奇異果",
                "en": "Kiwi",
                "image": "https://d1w7312wesee68.cloudfront.net/LN3NsOPKWOH4ltEulM6nzMl2EFlecto_iCBO2cxCXXQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/67e2198d-8fa4-4a6f-b73d-2cc0f1500ff9.png",
                "price": 5.25,
                "descZh": "奇異果，以水果制成。",
                "descEn": "Kiwi is made with Fruit."
            },
            {
                "id": "248dd650-5aba-4656-abd0-4715e03474d4",
                "zh": "木瓜",
                "en": "Papaya",
                "image": "https://d1w7312wesee68.cloudfront.net/eupWbVWhaWg9cmzqcvOAie1-kowg6u8HkcToEyOnqC4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/45fe424b-f953-4a40-9cbd-2e663853c301.png",
                "price": 5.25,
                "descZh": "木瓜，以水果制成。",
                "descEn": "Papaya is made with Fruit."
            },
            {
                "id": "7b90cd76-c4ad-4e21-93f4-9ef34443bdba",
                "zh": "酪梨",
                "en": "Avocado",
                "image": "https://d1w7312wesee68.cloudfront.net/GBclHB_AZjODPbcZpWgVNoTpIG3a9J0ReKV8Iq1wPac/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e90096d8-84e7-4377-a1f3-98d16f5ad436.png",
                "price": 5.25,
                "descZh": "酪梨，以水果制成。",
                "descEn": "Avocado is made with Fruit."
            },
            {
                "id": "c3554972-c325-460c-9851-40d3c1581208",
                "zh": "香蕉",
                "en": "Banana",
                "image": "https://d1w7312wesee68.cloudfront.net/Vrzqv5ZK56pA_2MlDeXP5OPxe6i8vC8evOXB_AbSkFo/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/981da972-1a2f-486e-8c40-3d349b840cef.png",
                "price": 5.25,
                "descZh": "香蕉，以水果制成。",
                "descEn": "Banana is made with Fruit."
            },
            {
                "id": "c5bab56a-3184-4cf4-8c7a-37436857505d",
                "zh": "草莓香蕉",
                "en": "Strawberry Banana",
                "image": "https://d1w7312wesee68.cloudfront.net/C6sgZAkkFE0SojJOK7skljwnB8UakBEfQ9sZUnkwtA4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/25f845f8-952b-406c-8b5d-328a4e181359.png",
                "price": 5.25,
                "descZh": "草莓香蕉，以水果制成。",
                "descEn": "Strawberry Banana is made with Fruit."
            },
            {
                "id": "a6521d69-4de9-4691-85b9-a1eab5b069cd",
                "zh": "草莓西瓜",
                "en": "Strawberry Watermelon",
                "image": "https://d1w7312wesee68.cloudfront.net/fYqOVbysKihgfHh4Rwtz4AzrMk8XNIKJg8UCcoxYNK8/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/66ac3601-27df-4d28-abd1-83dfba2c0b0b.png",
                "price": 5.25,
                "descZh": "草莓西瓜，以水果制成。",
                "descEn": "Strawberry Watermelon is made with Fruit."
            },
            {
                "id": "33260e21-0643-4baa-a1b3-be5c2abc1b30",
                "zh": "藍莓",
                "en": "Blueberry",
                "image": "https://d1w7312wesee68.cloudfront.net/VvDSukXTJ-9DePiN5zOmINyedrHkeBtVMr6JE9WmO7g/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/ad6d69b7-cbf9-4d91-99d9-eaac2f9a1db4.png",
                "price": 5.25,
                "descZh": "藍莓，以水果制成。",
                "descEn": "Blueberry is made with Fruit."
            },
            {
                "id": "bb53d014-9a6c-4b37-b349-63488e1e83cb",
                "zh": "草莓藍莓",
                "en": "Strawberry Blueberry",
                "image": "https://d1w7312wesee68.cloudfront.net/M4zFywv5wC_t17doWXbSzHi5xAbPD6lr73R7Onm3IQk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/81cab006-624a-43f2-a924-6f70822cc683.png",
                "price": 5.25,
                "descZh": "草莓藍莓，以水果制成。",
                "descEn": "Strawberry Blueberry is made with Fruit."
            }
        ]
    },
    {
        "id": "cream-float",
        "nameZh": "奶蓋",
        "nameEn": "Cream Float",
        "icon": "🥛",
        "items": [
            {
                "id": "27e68cf1-adca-4d6f-92d9-e64e2fa3524b",
                "zh": "奶蓋紅茶",
                "en": "Cream Float Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/h09wWP2dEHYDYaDZWk5Z2NhX7zazQNwPtvbDG2Uvei4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/52510cc2-a7f1-4d9e-afc8-99a9e7f3cff5.png",
                "price": 5.75,
                "descZh": "奶蓋紅茶，以牛奶、红茶制成。可能含过敏原：牛奶。",
                "descEn": "Cream Float Black Tea is made with Milk, Black Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "79b80f43-6d35-4dcb-852e-3669232532b8",
                "zh": "奶蓋綠茶",
                "en": "Cream Float Green Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/us98nYQc9CBdnWA3hqf3OqJsegJwm8l0is-Fg-ES0Hk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6fce17b1-07b5-4336-adc6-0cb8a4a5d362.png",
                "price": 5.75,
                "descZh": "奶蓋綠茶，以牛奶、绿茶制成。可能含过敏原：牛奶。",
                "descEn": "Cream Float Green Tea is made with Milk, Green Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "ba1a6839-0772-4e9d-bb7c-a9ad97b07ef8",
                "zh": "奶蓋古早味紅茶",
                "en": "Cream Float Old Fashioned Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/B9v7ULdBOx9F7hJ9vlDHsk2qaxBZaOECIo_N-wz3RmQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/87dfce5a-4c76-4d05-9266-97ee8800a563.png",
                "price": 6.5,
                "descZh": "奶蓋古早味紅茶，以牛奶、红茶制成。可能含过敏原：牛奶。",
                "descEn": "Cream Float Old Fashioned Black Tea is made with Milk, Black Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "178df6d2-b82c-4c60-af8c-37bb9729d197",
                "zh": "奶蓋烏龍",
                "en": "Cream Float Oolong Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/AFl63wZxElV94M_ER_sxwY-wbujhLb3MSYfrobLj4Ys/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/b066a633-20d1-4144-b483-fc2aaa6e6174.png",
                "price": 6.5,
                "descZh": "奶蓋烏龍，以牛奶、乌龙制成。可能含过敏原：牛奶。",
                "descEn": "Cream Float Oolong Tea is made with Milk, Oolong. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "934d9d21-b657-4a6b-bd37-34b4556b3a1e",
                "zh": "抹茶髒髒奶",
                "en": "Messy Matcha Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/0dWOvzOWdJm05URC6FSKCVpoDkrJGCJ2wRqf-WmQur0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/872f6068-fe9c-4488-9d84-cbb2b3becea7.png",
                "price": 6.5,
                "descZh": "抹茶髒髒奶，以牛奶、茶、抹茶制成。可能含过敏原：牛奶。",
                "descEn": "Messy Matcha Milk Tea is made with Milk, Tea, Matcha. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "fcb6646d-5eae-4d18-9db3-8fd6463a9406",
                "zh": "可可髒髒奶",
                "en": "Messy Chocolate Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/viLpdO5n58RBNfDU8uKTPmNFqHguDsoINz8xuhDDlv0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/ade74189-ee73-45b6-8e4a-3d7a99f81881.png",
                "price": 6.5,
                "descZh": "可可髒髒奶，以牛奶、茶、巧克力制成。可能含过敏原：牛奶。",
                "descEn": "Messy Chocolate Milk Tea is made with Milk, Tea, Chocolate. May contain allergens: Milk。 May contain allergens: Milk."
            }
        ]
    },
    {
        "id": "slush",
        "nameZh": "冰沙",
        "nameEn": "Slush",
        "icon": "🧊",
        "items": [
            {
                "id": "e0db9aa8-a730-4515-9121-dd6a0b880c8a",
                "zh": "鳳梨冰沙",
                "en": "Pineapple Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/HuVplKnaTsT2k8twa10vvr_rUlQSUbsYUUahuD3hOOo/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/474a318d-6d53-4c5e-9e96-3cb1ef2d7ca9.png",
                "price": 5.95,
                "descZh": "鳳梨冰沙，以凤梨、水果制成。",
                "descEn": "Pineapple Slush is made with Pineapple, Fruit."
            },
            {
                "id": "7b5ce84c-7160-459f-aa26-3de72b60ae21",
                "zh": "芋頭冰沙",
                "en": "Taro Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/Dwifa7cRGyEbgebyvnu48qCxFAp9Kd0z85n_5w9Y_7w/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9dd00246-71fe-438f-91a2-66f013c76cc4.png",
                "price": 5.95,
                "descZh": "芋頭冰沙，以芋头制成。",
                "descEn": "Taro Slush is made with Taro."
            },
            {
                "id": "64bcd173-cdb1-4b0f-a0e1-b698d65eacbc",
                "zh": "香瓜冰沙",
                "en": "Honeydew Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/vKwmr9tr7jk4-kx0sTnJV5eIakwTbRzk2jCF5gXEUdw/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/ee486cf6-9ff5-4495-81cb-213b6553f4f2.png",
                "price": 5.95,
                "descZh": "香瓜冰沙，以蜂蜜制成。",
                "descEn": "Honeydew Slush is made with Honey."
            },
            {
                "id": "22ca1558-c604-4fee-8125-0a4a0472e5b4",
                "zh": "紅豆冰沙",
                "en": "Red Bean Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/mVjeGql0dlU5bSN0th0y3Ot0149_o11bmMQcDh7d69c/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8cded3c5-766a-429d-8b3a-83f64dc683d4.png",
                "price": 6.5,
                "descZh": "紅豆冰沙，以红豆制成。",
                "descEn": "Red Bean Slush is made with Red Bean."
            },
            {
                "id": "8767aeac-0134-49d3-bb5b-cc67145fc16a",
                "zh": "巧克力冰沙",
                "en": "Chocolate Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/iAVHTgnCyl9i1IgDNW0kYTlblZJQTYKIdfGbIQTc2LI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2b1df809-fc68-4901-8de3-3790ad30e780.png",
                "price": 5.95,
                "descZh": "巧克力冰沙，以巧克力制成。",
                "descEn": "Chocolate Slush is made with Chocolate."
            },
            {
                "id": "0aebb0fb-bce0-4fc8-bff6-7abcdc7df95e",
                "zh": "奶茶冰沙",
                "en": "Milk Tea Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/KlEzv93dv76fzkkSFJebTffyWyMSemkJp2jCu0rTSrY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/335bcc8e-626c-4e45-8589-31c4eebb6aae.png",
                "price": 5.95,
                "descZh": "奶茶冰沙，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Milk Tea Slush is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "b7c82dc5-002d-4d8c-aa4e-fb4058012b57",
                "zh": "椰子冰沙",
                "en": "Coconut Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/yIFGdTssS4ekWMi6P87R6eWXRx3Lpq7C_AbD--Mlm_U/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/615ee45f-8f28-4f42-b1d5-a4c44cbff1bf.png",
                "price": 5.95,
                "descZh": "椰子冰沙，以椰子制成。",
                "descEn": "Coconut Slush is made with Coconut."
            },
            {
                "id": "1577e19e-803f-4379-9764-690f5f2c0bae",
                "zh": "歐瑞兒冰沙",
                "en": "Oreo Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/a_TxXY5tklUhde3CmdlDpQlcPItMNtBk2_U0kJ7uEl4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/66c3705e-6e55-4a9c-b672-2b57991298eb.png",
                "price": 6.95,
                "descZh": "歐瑞兒冰沙，以小麦、饼干制成。可能含过敏原：小麦。",
                "descEn": "Oreo Slush is made with Wheat, Cookie. May contain allergens: Wheat。 May contain allergens: Wheat."
            },
            {
                "id": "1c00751c-08d3-4a0d-91f6-3b6f4b67aa0d",
                "zh": "芋頭歐瑞兒冰沙",
                "en": "Taro Oreo Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/MFIE1q2qaeCpggvsACDPLIrcpnIY5NB9ZcSVpGu-adM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/796d08f7-84f8-4d11-bd96-eeb08a1e7ba1.png",
                "price": 6.95,
                "descZh": "芋頭歐瑞兒冰沙，以小麦、芋头、饼干制成。可能含过敏原：小麦。",
                "descEn": "Taro Oreo Slush is made with Wheat, Taro, Cookie. May contain allergens: Wheat。 May contain allergens: Wheat."
            },
            {
                "id": "954a48e6-1ad8-4c10-a73a-b50c94431936",
                "zh": "沖繩布丁冰沙",
                "en": "Okinawa Pudding Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/h0RgzANyhy0tqImQKd9KkGrX_ZsUuYWntTxW22W6jyQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/f111e604-a241-49c5-8d34-7f094041241d.png",
                "price": 6.5,
                "descZh": "沖繩布丁冰沙，以牛奶、布丁制成。可能含过敏原：牛奶。",
                "descEn": "Okinawa Pudding Slush is made with Milk, Pudding. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "443fea4a-8ab6-419d-aaea-f1b814b0119f",
                "zh": "巧克力香蕉冰沙",
                "en": "Banana Chocolate Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/V7q7DtWpzQuuf4eVVoLbpakjPCsCrhvyiiAuDe4bbS4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/23553643-9037-4f10-8015-038ec1fb100a.png",
                "price": 6.5,
                "descZh": "巧克力香蕉冰沙，以巧克力、水果制成。",
                "descEn": "Banana Chocolate Slush is made with Chocolate, Fruit."
            },
            {
                "id": "22d1dc07-4ffd-4e0d-84a5-61ee2aa4da3b",
                "zh": "草莓芒果冰沙",
                "en": "Strawberry Mango Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/9PmrZyJAjo48lSGDva91JbvOZ0PvKtboxVGFD_Vl-Ps/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/10d2f8ec-70c5-4a92-9df1-740ff9acc56c.png",
                "price": 6.95,
                "descZh": "草莓芒果冰沙，以水果制成。",
                "descEn": "Strawberry Mango Slush is made with Fruit."
            },
            {
                "id": "459a921e-2322-4061-818d-24f47a7d5efb",
                "zh": "摩卡歐瑞兒冰沙",
                "en": "Mocha Oreo Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/G6UBYY6YwinYW2Gp6JRZxxaP2wI0p_hoAw5rJOJG0bs/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/f64fa8c2-8a38-494e-a811-275353a9be72.png",
                "price": 6.95,
                "descZh": "摩卡歐瑞兒冰沙，以小麦、巧克力、咖啡、饼干制成。可能含过敏原：小麦。",
                "descEn": "Mocha Oreo Slush is made with Wheat, Chocolate, Coffee, Cookie. May contain allergens: Wheat。 May contain allergens: Wheat."
            },
            {
                "id": "11356f19-7c8f-4865-b7b3-0c9bbbe968de",
                "zh": "摩卡咖啡冰沙",
                "en": "Mocha Coffee Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/A8uJx9rWfu7K77a1zwYWxx_CcwXxdWnAaYxWzDqbYbk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e036002f-e1cf-4757-a590-ac263973d788.png",
                "price": 5.95,
                "descZh": "摩卡咖啡冰沙，以巧克力、咖啡制成。",
                "descEn": "Mocha Coffee Slush is made with Chocolate, Coffee."
            },
            {
                "id": "349122dd-0635-4833-a8dd-2d119b218cbf",
                "zh": "養樂多冰沙",
                "en": "Calpico Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/ff-zNmf5CBJHshiO-q0L4IDszArkazfv-K1vIstKUzY/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/b4bdab78-532f-4325-9bb0-50b5e22a5e7b.png",
                "price": 5.95,
                "descZh": "養樂多冰沙，以牛奶、养乐多制成。可能含过敏原：牛奶。",
                "descEn": "Calpico Slush is made with Milk, Calpico. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "be2fdd0a-6d99-44ac-8942-4b5404654e25",
                "zh": "百香果養樂多冰沙",
                "en": "Passionfruit Calpico Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/mT34ASBaFA2eJS1MAnMJfy-gCECrvAiY-elGZVdi6c0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/805a918f-409f-452d-a2de-876051839d00.png",
                "price": 5.95,
                "descZh": "百香果養樂多冰沙，以牛奶、养乐多、水果制成。可能含过敏原：牛奶。",
                "descEn": "Passionfruit Calpico Slush is made with Milk, Calpico, Fruit. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "96b13643-84cc-427c-a48c-e99159c5e8cc",
                "zh": "青蘋果養樂多冰沙",
                "en": "Green Apple Calpico Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/3hN5UKGPKAgNj2ZTP5hi4su2qjQjaQTxhdC5TUvvoqQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/a2ff78a8-d3b7-487d-851c-751f57adb9ac.png",
                "price": 5.95,
                "descZh": "青蘋果養樂多冰沙，以牛奶、养乐多、水果制成。可能含过敏原：牛奶。",
                "descEn": "Green Apple Calpico Slush is made with Milk, Calpico, Fruit. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "44638b48-db60-45d1-9a82-534c5c282b0f",
                "zh": "新鮮芋泥冰沙",
                "en": "Fresh Taro Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/WskPxygJajtHV0yDRqSOlqpuATtubGXrM5mP4T_SWzI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/aef0236f-5137-4f00-8c79-8f26e8fa8ec4.png",
                "price": 6.5,
                "descZh": "新鮮芋泥冰沙，以芋头制成。",
                "descEn": "Fresh Taro Slush is made with Taro."
            },
            {
                "id": "e06ecf70-1878-4b05-aca3-443ef7338e14",
                "zh": "草莓冰淇淋冰沙",
                "en": "Strawberry Ice Cream Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/3iB6zNFBM4HKOuNw2F3NIjXK2HH8r8w_tKE-u2cs_sc/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/16438314-5fa8-459f-b7ed-d9ab288f0207.png",
                "price": 6.95,
                "descZh": "草莓冰淇淋冰沙，以牛奶、冰淇淋、水果制成。可能含过敏原：牛奶。",
                "descEn": "Strawberry Ice Cream Slush is made with Milk, Ice Cream, Fruit. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "2a50d7a2-9bed-461a-b0f2-4ecfce3a2126",
                "zh": "芋頭冰淇淋冰沙",
                "en": "Taro Ice Cream Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/p6TSwDeIy-DyS48lIrLDPntTHZsCnTSKnLK2uh6yOck/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/17a427f0-01b2-41c4-ac79-0f3679b7c76d.png",
                "price": 6.95,
                "descZh": "芋頭冰淇淋冰沙，以牛奶、芋头、冰淇淋制成。可能含过敏原：牛奶。",
                "descEn": "Taro Ice Cream Slush is made with Milk, Taro, Ice Cream. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "d4a402ff-0b39-4418-80ae-bf76a789cfb0",
                "zh": "芒果冰淇淋冰沙",
                "en": "Mango Ice Cream Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/kM2IKjYSqJQZDSVNbj-cm6vbKIb8SiUKopjBO2Id_Gw/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/4e23c9f3-dc7a-4f6e-b052-d3e90f3d3947.png",
                "price": 6.95,
                "descZh": "芒果冰淇淋冰沙，以牛奶、冰淇淋、水果制成。可能含过敏原：牛奶。",
                "descEn": "Mango Ice Cream Slush is made with Milk, Ice Cream, Fruit. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "e47097ab-0127-4a96-8da7-3c33421bacb1",
                "zh": "日式抹茶冰淇淋冰沙",
                "en": "Matcha Ice Cream Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/bJ744nAXFg6744Bfoa4Mhnic3nbKdKZcmLSd_WxCRRc/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/daf73263-7ae7-4ab2-ad2b-43a8a94770e2.png",
                "price": 6.95,
                "descZh": "日式抹茶冰淇淋冰沙，以牛奶、茶、冰淇淋、抹茶制成。可能含过敏原：牛奶。",
                "descEn": "Matcha Ice Cream Slush is made with Milk, Tea, Ice Cream, Matcha. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "399ed433-c211-47d8-88e2-64ed6bf4d54b",
                "zh": "奶茶冰淇淋冰沙",
                "en": "Milk Tea Ice Cream Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/YHAWKv2MWKar17bowo2JbeXa-HS9NXdgWPGN1UhlcZM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/226dfdcf-c2ee-4569-974a-d2fb741f4fb9.png",
                "price": 6.95,
                "descZh": "奶茶冰淇淋冰沙，以牛奶、茶、冰淇淋制成。可能含过敏原：牛奶。",
                "descEn": "Milk Tea Ice Cream Slush is made with Milk, Tea, Ice Cream. May contain allergens: Milk。 May contain allergens: Milk."
            }
        ]
    },
    {
        "id": "specialty-drinks",
        "nameZh": "特調",
        "nameEn": "Specialty Drinks",
        "icon": "✨",
        "items": [
            {
                "id": "4471e239-3bd2-40a9-b009-c54a722b9425",
                "zh": "豆花",
                "en": "Tofu Dessert",
                "image": "https://d1w7312wesee68.cloudfront.net/OdudQSsjkXraaMFpBAzigS_bb9YuFfkeZPWST3GFwEQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/babf6602-ef74-42db-9dce-59020376c38f.png",
                "price": 6.25,
                "descZh": "豆花，以大豆、豆腐制成。可能含过敏原：大豆。",
                "descEn": "Tofu Dessert is made with Soy, Tofu. May contain allergens: Soy。 May contain allergens: Soy."
            },
            {
                "id": "44dcf86a-d097-40eb-85b3-815180f43ab9",
                "zh": "古早味紅茶",
                "en": "Old Fashion Black Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/NeYECDY6fUL02GjQ-Pbv6y-pjKQPfMfweVL3wLrgXhg/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6595b4ce-47bc-49dd-86d9-5993d5577f60.png",
                "price": 6.5,
                "descZh": "古早味紅茶，以红茶制成。",
                "descEn": "Old Fashion Black Tea is made with Black Tea."
            },
            {
                "id": "f813fe5a-b54f-413b-8287-faf7ca94b1ab",
                "zh": "夏日戀曲",
                "en": "Pinacolada Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/buhz38PjO1DHw5tabgwkxYdRlLMbVuk2MVqSAm4EnWo/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9e5de768-b5bc-46b3-b8f3-79bde53cbed5.png",
                "price": 6.5,
                "descZh": "夏日戀曲为店内特调。",
                "descEn": "Pinacolada Slush is a house specialty."
            },
            {
                "id": "1a78fa5c-e462-470f-97b7-2cab6523d00b",
                "zh": "金莎巧克力冰沙",
                "en": "Ferrero Rocher Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/NoBVBF4BNlpTV0NMzbLtiJSq67tjdI4pGubxKts1_wU/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2f75b1f2-fb5b-4feb-a611-3dcd35a9bdd9.png",
                "price": 6.5,
                "descZh": "金莎巧克力冰沙，以榛果、小麦、巧克力、饼干制成。可能含过敏原：榛果、小麦。",
                "descEn": "Ferrero Rocher Slush is made with Hazelnut, Wheat, Chocolate, Cookie. May contain allergens: Tree Nuts, Wheat。 May contain allergens: Hazelnut, Wheat."
            },
            {
                "id": "c60ca8f5-9fb2-4222-a2b1-26db2ee25140",
                "zh": "白巧克力歐瑞兒冰沙",
                "en": "White Chocolate Oreo Slush",
                "image": "https://d1w7312wesee68.cloudfront.net/pXcALMqMby1pyWwvdt5t69oqngSPnaKI4DzyAwJhaxI/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/0252f2c5-cfca-4813-aa3a-26c5f58310d4.png",
                "price": 6.5,
                "descZh": "白巧克力歐瑞兒冰沙，以小麦、巧克力、饼干制成。可能含过敏原：小麦。",
                "descEn": "White Chocolate Oreo Slush is made with Wheat, Chocolate, Cookie. May contain allergens: Wheat。 May contain allergens: Wheat."
            },
            {
                "id": "dbc5ca85-0e21-414d-9433-e24d41ed3064",
                "zh": "熱",
                "en": "(Hot) Tofu Dessert (",
                "image": "https://d1w7312wesee68.cloudfront.net/P28lAeSQj1RvxYOc_lZD2kMqiTtkuopp_Yd78Cjj0ZM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/0d8a8b4e-53fc-4726-aa23-4336348e1705.png",
                "price": 6.25,
                "descZh": "熱，以大豆、豆腐制成。可能含过敏原：大豆。",
                "descEn": "Hot) Tofu Dessert is made with Soy, Tofu. May contain allergens: Soy。 May contain allergens: Soy."
            },
            {
                "id": "088b085d-063f-46b6-a77a-cc3ce9933d44",
                "zh": "古早味奶茶",
                "en": "Old Fashion Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/nRRbRw7jATCLkmytR6vTdp_QNOeRJAMXtUfwwYL8e3c/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/8bf4498d-24ca-4bb1-bf72-6b8ff965a9e1.png",
                "price": 6.5,
                "descZh": "古早味奶茶，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Old Fashion Milk Tea is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "d4e24120-ce8f-4d85-901b-6342c10587f7",
                "zh": "伯爵奶茶",
                "en": "Earl Grey Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/SPk-er1utzoeIdZQcoe7ND_nX6MRNM33FszugN3-_6I/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/e0d2c41b-e0c9-4619-9f33-a2a09564e482.png",
                "price": 6.5,
                "descZh": "伯爵奶茶，以牛奶、红茶制成。可能含过敏原：牛奶。",
                "descEn": "Earl Grey Milk Tea is made with Milk, Black Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "4cdc168d-955e-4355-93c4-275e0cdfaa4c",
                "zh": "烏龍奶茶",
                "en": "Oolong Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/_YHPoRoFmIvKR3I87qUKk_9YbzLnV6GdbvieR669UJQ/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/2f137a47-9229-4149-8b69-e77b6e3c0b9e.png",
                "price": 6.5,
                "descZh": "烏龍奶茶，以牛奶、乌龙制成。可能含过敏原：牛奶。",
                "descEn": "Oolong Milk Tea is made with Milk, Oolong. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "cf8b203a-2cff-4905-afd4-a7cc3672bf17",
                "zh": "日式烤奶茶",
                "en": "Japanese Roasted Milk Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/Ijq5SoATnQV7Qrtt1NhwQJ-oGUA8ffS1aEUFYBarqT0/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/6725e9f6-c9c4-4862-87bc-1dd9f671e55f.png",
                "price": 6.5,
                "descZh": "日式烤奶茶，以牛奶、茶制成。可能含过敏原：牛奶。",
                "descEn": "Japanese Roasted Milk Tea is made with Milk, Tea. May contain allergens: Milk。 May contain allergens: Milk."
            },
            {
                "id": "e62b0e26-58e2-4ee3-89d1-4f32bd782d67",
                "zh": "黑糖珍珠鮮奶",
                "en": "Brown Sugar Pearl Latte",
                "image": "https://d1w7312wesee68.cloudfront.net/5nW8lOt92AKLErEREH8FThyBn6CoBeLO9EXbRZNotlM/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/c9a2698c-3c06-41fd-93b7-4e51cbacc2d4.png",
                "price": 6.95,
                "descZh": "黑糖珍珠鮮奶，以牛奶、珍珠、黑糖制成。可能含过敏原：牛奶。",
                "descEn": "Brown Sugar Pearl Latte is made with Milk, Tapioca, Brown Sugar. May contain allergens: Milk。 May contain allergens: Milk."
            }
        ]
    },
    {
        "id": "specialty-hot-drinks",
        "nameZh": "特別熱飲",
        "nameEn": "Specialty Hot Drinks",
        "icon": "☕",
        "items": [
            {
                "id": "698d5c9e-d6e7-4d47-b7ed-bd87548a1f52",
                "zh": "熱",
                "en": "Hot Ginger Tea (",
                "image": "https://d1w7312wesee68.cloudfront.net/g5rHN4J_6xR1xg2g-GGgvmhKIne867Rn2Kz7ECVx9M4/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/ee86bcd0-3554-48c9-9d1a-c13beef37702.png",
                "price": 6.5,
                "descZh": "熱，以茶、姜制成。",
                "descEn": "Hot Ginger Tea is made with Tea, Ginger."
            },
            {
                "id": "ff596e04-bc77-446f-a294-804099e18b61",
                "zh": "桂圓紅茶",
                "en": "(Hot) Honey Logan Tea",
                "image": "https://d1w7312wesee68.cloudfront.net/P_i3bH1Win_gn1WSChO01_BlFVWXwBKAwwFVMikB-co/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/d6f9401e-ad19-4dbe-955e-6d899d835bcd.png",
                "price": 6.5,
                "descZh": "桂圓紅茶，以红茶、蜂蜜、桂圆制成。",
                "descEn": "Hot) Honey Logan Tea is made with Black Tea, Honey, Longan."
            },
            {
                "id": "72b4ba09-b829-479d-a80f-77c1f23e273d",
                "zh": "熱",
                "en": "Hot Honey Logan Ginger Tea (",
                "image": "https://d1w7312wesee68.cloudfront.net/FFQgPBZWJSJuFVcSaKSXKFtEQZEK7I_a6yejsJkIpuk/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/9273365f-0120-4d83-8928-7f39f5b2bb75.png",
                "price": 6.5,
                "descZh": "熱，以茶、蜂蜜、姜、桂圆制成。",
                "descEn": "Hot Honey Logan Ginger Tea is made with Tea, Honey, Ginger, Longan."
            },
            {
                "id": "0dbee6f9-0bc1-4a72-9957-9a3b7ded8f24",
                "zh": "熱",
                "en": "Hot Honey Logan Red Date Tea (",
                "image": "https://d1w7312wesee68.cloudfront.net/NNFWz2kMm1UKtyhsvl1rDRnQ0V9WaNan8-IZYTRyS-g/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/794c0a9b-31c3-4d14-b53e-4929bfb2c743.png",
                "price": 6.5,
                "descZh": "熱，以茶、蜂蜜、桂圆、红枣制成。",
                "descEn": "Hot Honey Logan Red Date Tea is made with Tea, Honey, Longan, Red Date."
            },
            {
                "id": "b3b6d4ca-b4f4-47aa-880c-24691ba0829d",
                "zh": "熱",
                "en": "Hot Honey Chrysanthemum Tea (",
                "image": "https://d1w7312wesee68.cloudfront.net/d-KJtIZvxK9cxhMXK06qdbWbIWvV68QQq2xOnagui0c/resize:fit:720:720/plain/s3://toasttab/menu_service/restaurants/7c1a2622-80e5-4c5f-84fe-f1389bdf14b3/MenuItem/23b74f0f-0543-47ad-975e-e577726aacec.png",
                "price": 6.5,
                "descZh": "熱，以茶、蜂蜜、菊花制成。",
                "descEn": "Hot Honey Chrysanthemum Tea is made with Tea, Honey, Chrysanthemum."
            }
        ]
    }
];
