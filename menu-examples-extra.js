const extraMenuExamples = [
  {
    title: "Da Pietro｜海鮮與義大利麵",
    rows: [
      ["Burrata in bread crust with Trapani-style pesto (€16.80).", "麵包外皮包覆布拉塔起司，搭配特拉帕尼式青醬（€16.80）。", "bread crust 是麵包外皮；burrata 是義大利鮮起司。"],
      ["Orecchiette with clams and lemon pesto (€29.90).", "蛤蜊檸檬青醬耳朵麵（€29.90）。", "orecchiette 是耳朵形義大利麵；clams 是蛤蜊。"],
      ["Spaghetti with mussels, cherry tomatoes and ‘pane dei poveri’ (pan-fried bread crumble) (€24.80).", "淡菜、小番茄與香煎麵包碎義大利麵（€24.80）。", "mussels 是淡菜；bread crumble 是麵包碎。"],
      ["Spaghetti with octopus and shelled chestnut ragù (€27.80).", "章魚栗子慢煮醬義大利麵（€27.80）。", "ragù 指慢煮醬；shelled chestnuts 是去殼栗子。"],
      ["Spaghetti with blue lobster or spiny lobster (price varies by market).", "藍龍蝦或刺龍蝦義大利麵（價格依市價而定）。", "price varies by market 表示價格隨市價變動。"],
      ["Bari-style ‘tiella’ with rice, potatoes and mussels (€26.50; to be ordered one day in advance).", "巴里式米飯、馬鈴薯與淡菜烤鍋（€26.50；須提前一天預訂）。", "in advance 表示事先；mussels 是淡菜。"]
    ]
  },
  {
    title: "法國餐廳｜前菜與主菜",
    rows: [
      ["Poached eggs with bacon and mushrooms, white wine sauce (€18).", "水波蛋搭配培根、蘑菇與白酒醬（€18）。", "poached eggs 是水波蛋；white wine sauce 是白酒醬。"],
      ["Snails in sweet garlic sauce (€18).", "甜蒜醬蝸牛（€18）。", "snails 是蝸牛；garlic 是大蒜。"],
      ["Butternut and hazelnut ravioli, cecina and parmesan (€18).", "奶油南瓜榛果義大利餃，搭配風乾肉與帕瑪森起司（€18）。", "hazelnut 是榛果；ravioli 是包餡義大利麵。"],
      ["Lamb tagine, semolina with spices (€28).", "摩洛哥燉羊肉與香料粗麥粉（€28）。", "tagine 是北非燉菜；semolina 是粗麥粉。"],
      ["Salmon fillet, mixed vegetables, butter sauce with verjuice (€28).", "鮭魚排、綜合蔬菜與青葡萄酸汁奶油醬（€28）。", "fillet 是去骨魚排；verjuice 是未熟葡萄製成的酸汁。"]
    ]
  },
  {
    title: "義式手工菜單｜前菜與起司",
    rows: [
      ["Parmigiana di melanzane (€9.50): fried eggplant with tomato sauce, mozzarella, and Parmesan cheese, baked in the oven.", "茄子帕瑪森焗烤（€9.50）：炸茄子、番茄醬、莫札瑞拉與帕瑪森起司後進烤箱焗烤。", "含茄子、乳製品與油炸食材；baked in the oven 表示經過烤箱焗烤。"],
      ["Carpaccio di carne (€15.00): 130g of beef marinated with lemon, served with Parmesan, arugula, cherry tomatoes, and citrus mayonnaise with garlic and capers.", "生牛肉薄片（€15.00）：130 克檸檬醃牛肉，搭配帕瑪森、芝麻葉、小番茄，以及蒜味酸橘美乃滋與酸豆。", "carpaccio 通常是生或輕度醃漬的肉類薄片；mayonnaise 通常含蛋。"],
      ["Vegetales Parrillados (€10.00): grilled eggplant, zucchini, pepper, mushroom, tomato, and cherry tomatoes with balsamic vinegar reduction.", "烤蔬菜拼盤（€10.00）：烤茄子、櫛瓜、甜椒、蘑菇、番茄與小番茄，搭配巴薩米克醋濃縮醬。", "grilled 表示烤製；balsamic vinegar reduction 是濃縮後較甜稠的巴薩米克醋醬。"],
      ["Ensalada Caprese di bufala (€10.50): mozzarella cheese and tomatoes with balsamic vinegar, pesto, and oregano.", "水牛莫札瑞拉卡布里沙拉（€10.50）：莫札瑞拉起司、番茄、巴薩米克醋、青醬與奧勒岡。", "Caprese 是經典義式番茄起司沙拉；pesto 可能含乳製品與堅果。"],
      ["Mozzarella Divino (€11.00): Italian smoked mozzarella with Serrano ham, Parmesan, cherry tomatoes, pesto, and balsamic vinegar reduction.", "招牌煙燻莫札瑞拉（€11.00）：義式煙燻莫札瑞拉、塞拉諾火腿、帕瑪森、小番茄、青醬與巴薩米克醋濃縮醬。", "含豬肉、乳製品，青醬可能含堅果；smoked mozzarella 是煙燻莫札瑞拉。"]
    ]
  },
  {
    title: "義式手工菜單｜千層麵與義大利麵",
    rows: [
      ["Lasagna di carne (€12.50): lasagna with Bolognese sauce (beef and pork), mozzarella, béchamel sauce, and Parmesan cheese.", "肉醬千層麵（€12.50）：波隆那醬（牛肉與豬肉）、莫札瑞拉、白醬與帕瑪森起司。", "含牛、豬、乳製品與麩質；Bolognese 是波隆那肉醬。"],
      ["Lasagna Vegetariana (€12.00): lasagna with béchamel, pesto, mushrooms, mozzarella, and Parmesan cheese.", "蔬食千層麵（€12.00）：白醬、青醬、蘑菇、莫札瑞拉與帕瑪森起司。", "vegetariana 表示蔬食，但含乳製品與麩質；pesto 可能含堅果。"],
      ["Ravioli 4 quesos (€12.00): ravioli stuffed with ricotta, mascarpone, Parmesan, and pecorino in pink sauce with ham.", "四種起司餃子麵（€12.00）：內餡為瑞可塔、馬斯卡彭、帕瑪森與佩科里諾，搭配粉紅醬與火腿。", "4 quesos 指四種起司；含豬肉、乳製品與麩質。"],
      ["Tortellini Boscaiola (€12.00): meat-filled tortellini in a creamy sauce with ham, mushrooms, peas, and Parmesan cheese.", "森林風味義式餃子麵（€12.00）：包肉餡的托特里尼，搭配火腿、蘑菇、豌豆與帕瑪森奶油醬。", "Boscaiola 是常見的森林風味，通常有蘑菇與奶油醬。"],
      ["Tortellini porcini (€12.00): meat-filled tortellini in a creamy porcini mushroom sauce with Parmesan cheese.", "牛肝菌義式餃子麵（€12.00）：包肉餡的托特里尼，搭配牛肝菌奶油醬與帕瑪森起司。", "porcini 是牛肝菌；含肉、乳製品與麩質。"],
      ["Gnocchi al Pesto Rosso (€12.00): homemade potato-and-egg dumplings with red pesto, basil, Parmesan, garlic, pine nuts, and sun-dried tomato oil.", "紅青醬馬鈴薯麵糰（€12.00）：手工馬鈴薯蛋麵糰，搭配紅青醬、羅勒、帕瑪森、大蒜、松子與油漬番茄油。", "gnocchi 是馬鈴薯麵糰；含蛋、乳製品與松子。"],
      ["Gnocchi Pomodoro fresco (€12.00): homemade potato-and-egg dumplings in fresh cherry tomato sauce with garlic, basil, and Parmesan cheese.", "新鮮番茄馬鈴薯麵糰（€12.00）：手工馬鈴薯蛋麵糰，搭配小番茄醬、大蒜、羅勒與帕瑪森起司。", "pomodoro fresco 是新鮮番茄風味；含蛋與乳製品。"]
    ]
  },
  {
    title: "義式手工菜單｜管麵、寬麵與肉丸",
    rows: [
      ["Gnocchi Bolognesa (€12.00): homemade potato-and-egg dumplings in Bolognese sauce with beef, pork, and Parmesan cheese.", "波隆那肉醬馬鈴薯麵糰（€12.00）：手工馬鈴薯蛋麵糰，搭配牛豬肉波隆那醬與帕瑪森起司。", "Bolognese 常以牛豬肉慢煮；含蛋、乳製品與肉類。"],
      ["Rigatoni Bolognesa (€11.00): rigatoni pasta with Bolognese sauce (beef and pork) and Parmesan cheese.", "波隆那肉醬管麵（€11.00）：管麵、牛豬肉波隆那醬與帕瑪森起司。", "rigatoni 是粗管狀義大利麵；含麩質、肉類與乳製品。"],
      ["Rigatoni Pesto Rosso (€11.00): rigatoni with red pesto sauce, basil, Parmesan, garlic, pine nuts, sun-dried tomato, and oil; spicy on request.", "紅青醬管麵（€11.00）：管麵、紅青醬、羅勒、帕瑪森、大蒜、松子、油漬番茄與橄欖油；可要求加辣。", "pesto rosso 是紅色青醬；含乳製品與松子，spicy on request 表示可選擇加辣。"],
      ["Fettuccine salsa Porcini (€12.00): homemade pasta with flour and egg in creamy porcini mushroom sauce and Parmesan cheese.", "牛肝菌奶油寬麵（€12.00）：手工麵粉蛋寬麵，搭配牛肝菌奶油醬與帕瑪森起司。", "fettuccine 是寬扁麵；含蛋、麩質與乳製品。"],
      ["Polpette al sugo: meatballs made with beef, pork, ham, Parmesan, mozzarella, and breadcrumbs in fresh tomato and basil sauce, served with baked potatoes.", "番茄醬肉丸：牛肉、豬肉、火腿、帕瑪森、莫札瑞拉與麵包粉製成的肉丸，搭配新鮮番茄羅勒醬與烤馬鈴薯。", "polpette 是義式肉丸；含牛、豬、乳製品與麩質。"],
      ["Polpette porcini: meatballs with beef, pork, ham, Parmesan, mozzarella, and breadcrumbs in creamy porcini mushroom sauce, served with baked potatoes.", "牛肝菌醬肉丸：牛肉、豬肉、火腿、帕瑪森、莫札瑞拉與麵包粉肉丸，搭配牛肝菌奶油醬與烤馬鈴薯。", "含牛、豬、乳製品與麩質；porcini mushroom sauce 是牛肝菌奶油醬。"]
    ]
  },
  {
    title: "快餐速食與外帶｜加強例句",
    rows: [
      ["Classic Cheeseburger: beef patty, cheddar cheese, lettuce, tomato, onion, pickles, and house sauce.", "經典起司漢堡：牛肉排、切達起司、生菜、番茄、洋蔥、酸黃瓜與招牌醬。", "patty 是漢堡肉；pickles 是酸黃瓜。"],
      ["Crispy Chicken Burger: fried chicken, coleslaw, pickles, and mayonnaise.", "香脆炸雞漢堡：炸雞、涼拌高麗菜、酸黃瓜與美乃滋。", "coleslaw 是美式涼拌高麗菜；mayonnaise 通常含蛋。"],
      ["Chicken Nuggets: six pieces served with ketchup or barbecue sauce.", "雞塊：六塊，搭配番茄醬或烤肉醬。", "served with 表示「附上」；or 表示二選一。"],
      ["Hot Dog Combo: grilled sausage in a bun, fries, and a soft drink.", "熱狗套餐：麵包夾烤香腸、薯條與一杯汽水。", "combo 表示套餐；bun 是圓麵包。"],
      ["Pepperoni Pizza Slice: pepperoni, mozzarella, tomato sauce, and chili flakes.", "辣香腸披薩單片：辣香腸、莫札瑞拉、番茄醬與辣椒碎。", "slice 是單片；chili flakes 會增加辣度。"],
      ["Veggie Wrap: grilled vegetables, hummus, lettuce, tomato, and cucumber in a flatbread.", "蔬菜捲：烤蔬菜、鷹嘴豆泥、生菜、番茄與小黃瓜包入扁麵包。", "適合素食者，但仍可先確認醬料是否含乳製品。"],
      ["Could I get a large meal deal to go, with extra cheese and no onions?", "我可以要一份大份外帶套餐，加起司、不要洋蔥嗎？", "to go 是北美常用的「外帶」；歐洲常說 takeaway。"]
    ]
  },
  {
    title: "早午餐與蛋料理｜加強例句",
    rows: [
      ["Mediterranean Toast: sun-dried tomato, black olives, avocado, poached eggs, feta cheese, lemon zest, and hazelnut-walnut dukkah.", "地中海吐司：油漬番茄、黑橄欖、酪梨、水波蛋、菲達起司、檸檬皮與榛果核桃香料。", "含蛋、乳製品與堅果。"],
      ["Skinny Princess and the Pea Omelette: egg whites, sun-dried tomato, caramelised onion, goat's cheese, spinach, and baby sweet peas.", "蛋白歐姆蛋：油漬番茄、焦糖洋蔥、羊起司、菠菜與甜豌豆。", "egg whites 表示只用蛋白。"],
      ["Florentine: toasted ciabatta, poached eggs, sautéed spinach, and hollandaise.", "佛羅倫斯班尼迪克蛋：烤巧巴達、水波蛋、炒菠菜與荷蘭醬。", "Florentine 通常代表含菠菜。"],
      ["Classic Bacon: toasted ciabatta, poached eggs, smoked bacon, and hollandaise.", "經典培根班尼迪克蛋：烤巧巴達、水波蛋、煙燻培根與荷蘭醬。", "含豬肉、蛋與奶油醬。"],
      ["Royale: toasted ciabatta, poached eggs, smoked salmon, and hollandaise.", "皇家班尼迪克蛋：烤巧巴達、水波蛋、煙燻鮭魚與荷蘭醬。", "Royale 常以鮭魚取代培根。"],
      ["Lady Green: toasted ciabatta, poached eggs, guacamole, bacon, and hollandaise.", "酪梨班尼迪克蛋：烤巧巴達、水波蛋、酪梨醬、培根與荷蘭醬。", "guacamole 是酪梨醬。"],
      ["Chipotle Texan: toasted ciabatta, poached eggs, jalapeños, pico de gallo, and hollandaise.", "墨西哥辣椒班尼迪克蛋：烤巧巴達、水波蛋、墨西哥辣椒、番茄莎莎與荷蘭醬。", "jalapeños 表示有明顯辣度。"],
      ["Chorizo Hash: sautéed chorizo, potato, red peppers, onion, peas, and spinach with a fried egg, mint, and Tajín.", "西班牙臘腸薯塊：臘腸、馬鈴薯、紅椒、洋蔥、豌豆、菠菜、煎蛋、薄荷與塔辛香料。", "hash 是切碎食材拌炒的早餐。"],
      ["Huevos Rancheros: Mexican beans with chipotle pepper, soft fried eggs, pico de gallo, jalapeños, sour cream, and corn tortilla chips.", "墨西哥牧場蛋：豆子、煙燻辣椒、半熟煎蛋、莎莎、辣椒、酸奶油與玉米脆片。", "含多種辣椒，可先詢問辣度。"],
      ["Shakshuka: eggs in tomato, red and green pepper, and onion sauce with cumin, cayenne, feta, cilantro, and sourdough bread.", "北非蛋料理：蛋、番茄、紅綠椒、洋蔥、孜然、辣椒、菲達起司、香菜與酸種麵包。", "cayenne 是辣椒粉。"]
    ]
  },
  {
    title: "義式三明治與主菜｜加強例句",
    rows: [
      ["Syrniki: ricotta pancakes with sour cream and honey.", "里考塔起司煎餅：搭配酸奶油與蜂蜜。", "這是帶甜味的起司煎餅。"],
      ["Crudité: red prawns from Mazara del Vallo, Kristall oysters, and shrimps.", "海鮮冷盤：馬扎拉紅蝦、Kristall 生蠔與蝦。", "生蠔與紅蝦可能以生食呈現。"],
      ["Linguine Mancini with clams and mullet bottarga.", "Mancini 扁麵：搭配蛤蜊與烏魚子。", "bottarga 是鹹香魚卵乾。"],
      ["Spaghetti Mancini with tomato, stracciatella, and basil.", "Mancini 義大利直麵：番茄、絲綢起司與羅勒。", "stracciatella 是柔軟濃郁的起司。"],
      ["Milanese Risotto with saffron pistils.", "米蘭燉飯：加入番紅花蕊。", "saffron 會帶來金黃色與特殊香氣。"],
      ["Ossobuco with Milanese risotto.", "燉小牛膝：搭配米蘭燉飯。", "ossobuco 是帶骨髓的小牛膝。"],
      ["Australian Wagyu Roast Beef with mixed salad.", "澳洲和牛烤牛肉：搭配綜合沙拉。", "roast beef 通常切片供應。"],
      ["Veal Meatballs in sauce with mashed potatoes.", "小牛肉丸佐醬汁與馬鈴薯泥。", "veal 是小牛肉。"],
      ["Norway: durum wheat bread, marinated salmon, Philadelphia cheese, and lettuce.", "挪威三明治：杜蘭小麥麵包、醃鮭魚、奶油起司與生菜。", "marinated salmon 不一定全熟。"],
      ["Maxi Toast: triple-sliced bread, cooked ham, Fontina, lettuce, tomato, and mayonnaise.", "豪華吐司：三層麵包、熟火腿、芳提娜起司、生菜、番茄與美乃滋。", "triple-sliced 表示三層份量。"]
    ]
  },
  {
    title: "沙拉與湯品｜加強例句",
    rows: [
      ["Summer Salad: mixed salad, boiled egg, tuna, mozzarella, olives, cherry tomatoes, and focaccia croutons.", "夏日沙拉：綜合生菜、水煮蛋、鮪魚、莫札瑞拉、橄欖、小番茄與佛卡夏麵包丁。", "同時含魚、蛋、乳製品與麩質。"],
      ["Greek Salad: mixed salad, feta cheese, Greek yogurt, olives, and Tropea onion.", "希臘沙拉：綜合生菜、菲達起司、希臘優格、橄欖與特羅佩亞洋蔥。", "feta 與 yogurt 都是乳製品。"],
      ["Savory Salad: mixed salad, grilled chicken breast, boiled egg, and Parmesan shavings.", "鹹味沙拉：綜合生菜、烤雞胸、水煮蛋與帕瑪森薄片。", "適合想要含蛋白質的沙拉。"],
      ["Caesar Salad: romaine lettuce with crispy bacon, croutons, and Parmigiano Reggiano cheese shavings.", "凱薩沙拉：蘿蔓生菜、香脆培根、麵包丁與帕瑪森薄片。", "含豬肉與乳製品。"],
      ["Niçoise Salad: confit tuna, romaine lettuce, French beans, black olives, cherry tomatoes, medium-boiled egg, and balsamic dressing.", "尼斯沙拉：油封鮪魚、蘿蔓、四季豆、黑橄欖、小番茄、半熟蛋與巴薩米克醬。", "medium-boiled egg 是蛋黃較柔軟的水煮蛋。"],
      ["Crab Salad: jumbo lump crab meat, avocado relish, marinated tomato sauce, and candied cherry tomato.", "蟹肉沙拉：大塊蟹肉、酪梨佐料、醃番茄醬與蜜漬小番茄。", "jumbo lump 表示大塊蟹肉。"],
      ["Chicken Galangal Soup: chicken broth, galangal, lime leaf, local mushroom, leek, tofu, and grilled chicken satay skewer.", "南薑雞湯：雞湯、南薑、萊姆葉、蘑菇、韭蔥、豆腐與烤雞肉沙嗲。", "galangal 是南薑。"],
      ["Pumpkin Velouté: caramelised shrimp, roasted pumpkin, and pumpkin seeds.", "南瓜濃湯：焦糖化蝦、烤南瓜與南瓜籽。", "velouté 指口感滑順的濃湯。"],
      ["Bouillabaisse: baked sea bass, tiger prawn, scallop, mussel, saffron, and fennel.", "法式海鮮湯：烤海鱸魚、虎蝦、干貝、淡菜、番紅花與茴香。", "含多種魚貝類。"],
      ["Tom Yum Goong: traditional spicy prawn soup with lemongrass and galangal.", "冬蔭功湯：傳統辣味蝦湯，加入香茅與南薑。", "traditional spicy 表示通常有辣度。"]
    ]
  },
  {
    title: "西式主菜、披薩與甜點｜加強例句",
    rows: [
      ["New Zealand Lamb: grilled lamb with mashed potatoes and green pepper sauce.", "紐西蘭羊肉：烤羊肉、馬鈴薯泥與青胡椒醬。", "green pepper sauce 通常指青胡椒粒醬。"],
      ["Squid: grilled squid served with Da Lat vegetables and green chili sauce.", "烤魷魚：搭配大叻蔬菜與青辣椒醬。", "可詢問 green chili sauce 的辣度。"],
      ["Angus Beef: grilled beef with mashed potatoes and morel sauce.", "安格斯牛肉：烤牛肉、馬鈴薯泥與羊肚菌醬。", "morel 是羊肚菌。"],
      ["Norwegian Salmon: roasted salmon with Cajun spices, crushed zucchini and potatoes, lemon zest, basil, and tomato-pineapple sauce.", "挪威鮭魚：卡郡烤鮭魚、櫛瓜馬鈴薯泥、檸檬皮、羅勒與番茄鳳梨醬。", "Cajun spices 可能帶微辣。"],
      ["Seafood Platter: lobster, tiger prawns, calamari, sea bass, Hokkaido scallops, and grilled Da Lat vegetables.", "海鮮拼盤：龍蝦、虎蝦、魷魚、海鱸魚、北海道干貝與烤蔬菜。", "platter 通常適合分享。"],
      ["Pepperoni Pizza: pepperoni, mozzarella, tomato, and chili.", "辣香腸披薩：辣香腸、莫札瑞拉、番茄與辣椒。", "pepperoni 加 chili 會有辣度。"],
      ["Margherita Pizza: mozzarella, tomato, and basil.", "瑪格麗特披薩：莫札瑞拉、番茄與羅勒。", "經典且配料簡單的披薩。"],
      ["Chocolate Fondant: enjoyed with vanilla ice cream.", "巧克力熔岩蛋糕：搭配香草冰淇淋。", "fondant 通常有柔軟或流心內餡。"],
      ["Crème Brûlée: pandan cream and fresh berries.", "香蘭烤布蕾：香蘭奶油與新鮮莓果。", "含蛋與乳製品。"],
      ["Chef's Tiramisu: homemade ladyfingers, chocolate chips, bitter cocoa, coffee, Amaretto, berries, and mascarpone.", "主廚提拉米蘇：手指餅乾、巧克力、可可、咖啡、杏仁酒、莓果與馬斯卡彭。", "含酒精、乳製品與麩質。"]
    ]
  },
  {
    title: "泰式主廚精選｜加強例句",
    rows: [
      ["Gaeng Kati Puu Gub Bai Cha Plu: red curry crab meat with betel leaf, served with boiled egg and Thai vermicelli.", "紅咖哩蟹肉：蒌葉、水煮蛋與泰式米粉。", "含蟹肉與蛋。"],
      ["Gaeng Phed Ped Yang: grilled duck breast with sweet basil and red curry, accompanied by lychee and pineapple compote.", "紅咖哩烤鴨胸：甜羅勒、荔枝與鳳梨果醬。", "水果會平衡紅咖哩辣味。"],
      ["Goong Sarong Buer Tod: crisp rice noodle-wrapped prawn with fried betel leaf and sweet mango chili sauce.", "金絲炸蝦：米線包蝦、炸蒌葉與甜芒果辣椒醬。", "crispy 與 fried 都表示油炸。"],
      ["Yum Neu Yang: marinated grilled beef tenderloin salad with Thai herbs.", "泰式烤牛菲力沙拉：醃烤牛肉與泰國香草。", "yum 在泰式菜名中常指酸辣拌沙拉。"],
      ["Muek Kratiem Prik Thai: fried squid with garlic and pepper-squid ink sauce.", "蒜香胡椒炸魷魚：搭配墨魚汁醬。", "squid ink sauce 顏色深且海味濃。"],
      ["Plar Goong Yang: grilled prawn salad with Thai herbs.", "泰式烤蝦沙拉：搭配泰國香草。", "通常帶酸辣調味。"],
      ["Massaman Nua: Southern-style braised beef curry with chestnut and lotus seed, accompanied by pickled vegetables and roti.", "南方瑪莎曼燉牛咖哩：栗子、蓮子、醃菜與印度薄餅。", "roti 是可蘸咖哩的薄餅。"],
      ["Pla Sam Rod: crisp-fried sea bass fillet with three-flavour sweet chili sauce.", "三味酥炸海鱸魚：搭配甜辣醬。", "three-flavour 常包含甜、酸、辣。"],
      ["Pu Nim Pat Phong Kra Ri: wok-tossed crispy soft-shell crab with yellow curry sauce and Thai celery.", "黃咖哩軟殼蟹：酥脆軟殼蟹與泰國芹菜。", "soft-shell crab 通常可連殼食用。"],
      ["Hmoo Ob Nahm Phueng: roasted peppered pork spareribs with black pepper and honeycomb sauce.", "黑胡椒蜂蜜烤豬肋排。", "peppered 表示胡椒味明顯。"]
    ]
  },
  {
    title: "泰式沙拉、小食與甜點｜加強例句",
    rows: [
      ["Nue Yang Chim Chaeo: grilled beef striploin with spicy tamarind, roasted rice, and chili powder.", "泰式烤牛外脊：辣羅望子醬、烤米粉與辣椒粉。", "spicy 與 chili powder 都提示辣味。"],
      ["Yum Pla Salmon: seared salmon with coriander-mint salad and crispy pork crackling.", "炙煎鮭魚：香菜薄荷沙拉與香脆豬皮。", "含魚與豬肉。"],
      ["Larb Gai Thod: minced chicken balls with toasted rice powder, aromatic Thai herbs, and chili.", "炸雞肉拉帕：雞肉丸、烤米粉、泰式香草與辣椒。", "larb 是帶酸辣香草味的料理。"],
      ["Yum Ped Nahm Tok: spicy grilled duck salad with roasted rice powder and chili-mint salad.", "辣味烤鴨沙拉：烤米粉與辣椒薄荷沙拉。", "spicy 已明確標示辣味。"],
      ["Yum Ma Kuea Yaw Nue Poo: burnt Thai long eggplant with crab and hard-boiled egg.", "炙燒泰國長茄：蟹肉與全熟水煮蛋。", "burnt 在菜單常指炙燒焦香。"],
      ["Po Pia Pak: fresh summer roll and crispy spring roll with sweet chili dips.", "蔬菜春捲拼盤：生春捲、炸春捲與甜辣醬。", "同時有 fresh 與 crispy 兩種口感。"],
      ["Som Tum Puu Nim: crispy soft-shell crab with green papaya salad.", "軟殼蟹青木瓜沙拉。", "青木瓜沙拉通常酸辣。"],
      ["Tod Man Khaopod: crisp-fried corn cakes with pickled vegetables and sweet chili dip.", "酥炸玉米餅：醃菜與甜辣醬。", "corn cakes 在此是鹹味炸物。"],
      ["Kluay Tod: banana fritter with Thai tea ice cream.", "炸香蕉搭配泰式奶茶冰淇淋。", "fritter 是裹粉油炸。"],
      ["Tub Tim Siam: water chestnut with coconut milk and coconut ice cream.", "紅寶石甜品：荸薺、椰奶與椰子冰淇淋。", "water chestnut 是荸薺。"]
    ]
  },
  {
    title: "西班牙海鮮與小食｜加強例句",
    rows: [
      ["Benfumat organic smoked Icelandic cod.", "Benfumat 有機煙燻冰島鱈魚。", "smoked 表示煙燻，不是現烤。"],
      ["Dried salted tuna with ling roe and red tuna roe.", "鹽漬風乾鮪魚：搭配鱈魚卵與紅鮪魚卵。", "dried salted 表示鹹度較高。"],
      ["Alalunga line-caught European hake cheeks.", "釣捕歐洲無鬚鱈魚頰。", "line-caught 表示以釣線捕撈。"],
      ["Güeyumar charcoal-grilled razor clams.", "Güeyumar 炭烤竹蟶。", "razor clams 是長形貝類。"],
      ["One hundred percent acorn-fed Iberian ham on toast.", "百分之百橡果飼養伊比利火腿吐司。", "acorn-fed 是伊比利豬的重要品質描述。"],
      ["Albert Boronat pâté en croûte with free-range poultry, Iberian pork, and foie gras.", "酥皮肉派：放養禽肉、伊比利豬與鵝肝。", "pâté en croûte 是包在酥皮中的肉派。"],
      ["Donostiarra roll with tuna, anchovy, and piparra green chili.", "多諾斯蒂亞捲：鮪魚、鯷魚與 Piparra 青辣椒。", "anchovy 鹹味較重。"],
      ["La Viajera empanada with scallop and Iberian ham.", "La Viajera 餡餅：干貝與伊比利火腿。", "empanada 是包餡烘烤或油炸麵點。"],
      ["DiscarLux beef roll with smoked scamorza cheese.", "DiscarLux 牛肉捲：搭配煙燻斯卡莫札起司。", "scamorza 是義大利半硬質起司。"],
      ["Calamari sandwich with Ibarra green chili mayonnaise.", "魷魚三明治：搭配 Ibarra 青辣椒美乃滋。", "可詢問辣椒美乃滋是否很辣。"]
    ]
  },
  {
    title: "西班牙熟食與 Pinchos｜加強例句",
    rows: [
      ["La Seriación del Ibérico: acorn-fed Iberian ham, pork loin, salchichón cured sausage, and chorizo.", "伊比利熟食拼盤：橡果火腿、豬里肌、熟成香腸與西班牙臘腸。", "全部為豬肉熟食。"],
      ["Can Company sobrasada cured sausage with acacia honey.", "Sobrasada 熟成香腸：搭配金合歡蜂蜜。", "sobrasada 是可抹的西班牙豬肉腸。"],
      ["Cádiz-style marinated pork rind, the authentic one.", "加 Cádiz 風味醃豬皮。", "pork rind 是豬皮。"],
      ["L'Ermitage goose rillettes with gherkin.", "鵝肉醬：搭配酸黃瓜。", "rillettes 是慢煮後製成的肉醬。"],
      ["Cheeses from here and there with walnuts and quince jelly.", "綜合起司：搭配核桃與榅桲果凍。", "含乳製品與核桃。"],
      ["Casa Santoña anchovies from the Cantabrian Sea with Échiré butter.", "坎塔布里亞海鯷魚：搭配 Échiré 奶油。", "鯷魚通常鹹味濃。"],
      ["Codesa limited-series Gilda with gherkin, olive, and chili pepper skewer.", "Gilda 串：酸黃瓜、橄欖與辣椒。", "Gilda 是經典巴斯克小食。"],
      ["Indurain with tuna, piparra green chili, anchovy, and spring onion.", "Indurain 小食：鮪魚、青辣椒、鯷魚與青蔥。", "含兩種魚類。"],
      ["Smoked salmon pincho with Greek yogurt and truffle honey.", "煙燻鮭魚小點：希臘優格與松露蜂蜜。", "pincho 是一口大小的西班牙小食。"],
      ["Piquillo red pepper with spider crab.", "Piquillo 紅椒搭配蜘蛛蟹。", "spider crab 是蜘蛛蟹。"]
    ]
  },
  {
    title: "西班牙經典菜與甜點｜加強例句",
    rows: [
      ["Rufino artichokes confit in extra-virgin olive oil.", "Rufino 油封朝鮮薊：使用特級初榨橄欖油。", "confit 是低溫油封。"],
      ["Charcoal-grilled leek with romesco sauce.", "炭烤韭蔥：搭配 Romesco 堅果紅椒醬。", "romesco 通常含堅果。"],
      ["Ibyan hummus with Cornicabra extra-virgin olive oil and La Vera paprika.", "鷹嘴豆泥：Cornicabra 橄欖油與 La Vera 紅椒粉。", "hummus 主體是鷹嘴豆。"],
      ["Cured ham croquettes with fresh Latxa sheep's milk from the Ultzama Valley.", "熟成火腿可樂餅：使用 Latxa 羊奶。", "含豬肉、乳製品與麩質。"],
      ["Patatas bravas with aioli by Dabiz Muñoz.", "西班牙辣味馬鈴薯：搭配蒜味美乃滋。", "bravas 醬通常帶辣味。"],
      ["Rías Gallegas cockles, charcoal-grilled or fried.", "加利西亞鳥蛤：可選炭烤或油炸。", "點餐時需選 grilled 或 fried。"],
      ["Cambados clams in marinière sauce or fried.", "Cambados 蛤蜊：可選白酒海鮮醬或油炸。", "marinière sauce 常含白酒。"],
      ["La Fonda del Prado oxtail cannelloni.", "La Fonda del Prado 牛尾肉卷管麵。", "oxtail 是牛尾。"],
      ["Joselito charcoal-grilled Iberian pork shoulder.", "Joselito 炭烤伊比利豬肩。", "pork shoulder 肉味濃且油脂較多。"],
      ["Pionono Rufino 1949 Swiss roll flambéed with Macallan Double Cask 12 Years.", "Rufino 瑞士捲：以麥卡倫雙桶 12 年威士忌火焰炙燒。", "flambéed 表示使用酒精點火。"]
    ]
  },
  {
    title: "早餐、法國麵包與飲品｜加強例句",
    rows: [
      ["Scrambled eggs, fried eggs, or plain omelette, served with homemade bread, bacon, salad, and fried onion.", "炒蛋、煎蛋或原味歐姆蛋：附自製麵包、培根、沙拉與炸洋蔥。", "or 表示可選一種蛋料理。"],
      ["Omelette with ham and vegetables, served with homemade bread, bacon, salad, and fried onion.", "火腿蔬菜歐姆蛋：附自製麵包、培根、沙拉與炸洋蔥。", "除了火腿，配菜也含培根。"],
      ["Homemade pancakes with honey.", "自製鬆餅搭配蜂蜜。", "簡單甜味早餐。"],
      ["Sourdough bread with butter and jam or Nutella.", "酸種麵包：可搭配奶油與果醬，或榛果巧克力醬。", "or 表示二選一。"],
      ["Fruit salad with yogurt and honey.", "水果沙拉：搭配優格與蜂蜜。", "含乳製品。"],
      ["Roasted bell pepper, pesto, and salad baguette.", "烤甜椒、青醬與沙拉法國麵包。", "pesto 可能含起司與堅果。"],
      ["Il Tricolore baguette with mozzarella, basil, and tomato.", "義大利三色法國麵包：莫札瑞拉、羅勒與番茄。", "配料對應義大利國旗三色。"],
      ["Serrano ham baguette with tomato, pesto, and garlic.", "塞拉諾火腿法國麵包：番茄、青醬與大蒜。", "含豬肉。"],
      ["Veggie Wrap: mayonnaise, salad, bell pepper, tomato, onion, cucumber, and lime.", "蔬菜捲：美乃滋、生菜、甜椒、番茄、洋蔥、小黃瓜與萊姆。", "mayonnaise 通常含蛋。"],
      ["Mango Rice Mocktail: Filipino mango sticky rice syrup, mango, coconut, and lime.", "芒果糯米無酒精調飲：芒果糯米糖漿、芒果、椰子與萊姆。", "mocktail 表示無酒精調飲。"]
    ]
  }
];

extraMenuExamples.push(
  {
    title: "Da Pietro｜前菜與海鮮",
    rows: [
      ["Yellow pumpkin meatballs ‘alla parmigiana’, three-tomato sauce and fried leek nest (€15.80).", "帕瑪森風味黃南瓜丸，搭配三種番茄醬與炸韭蔥巢（€15.80）。", "pumpkin 是南瓜；leek 是韭蔥；fried 是油炸。"],
      ["White pizza (€7.80); with Parma prosciutto supplement (€8.80).", "白披薩（€7.80）；加帕瑪生火腿版本（€8.80）。", "white pizza 通常沒有番茄醬；prosciutto 是義式火腿。"],
      ["Langoustine on ice (€14 per piece, subject to availability); sea urchin (€6 per piece, subject to availability).", "冰鎮海螯蝦每隻 €14；海膽每個 €6，視供應情況而定。", "per piece 是每個；subject to availability 表示視供應情況而定。"],
      ["Grand seafood platter: tuna tartare, sea bass tartare, one scallop, one langoustine, one sea urchin (€40).", "豪華海鮮拼盤：鮪魚塔塔、海鱸魚塔塔、干貝、海螯蝦及海膽（€40）。", "tartare 通常指切碎的生食；platter 是拼盤。"],
      ["Sautéed mussels, clams and razor clams, garlic bread croutons (€24.80).", "炒淡菜、蛤蜊與蟶子，搭配蒜味麵包丁（€24.80）。", "sautéed 是快炒；razor clams 是蟶子；croutons 是麵包丁。"],
      ["Sliced scallops, marinated red apple carpaccio, sun-dried tomato purée and black truffle shavings (€24.80).", "干貝薄片、醃漬紅蘋果薄片、日曬番茄泥與黑松露薄片（€24.80）。", "scallops 是干貝；shavings 是削成的薄片。"],
      ["Mediterranean octopus toast in stew ‘alla diavola’ (spicy), Apulian stracciatella, Italian parsley chlorophyll and chili air (€19.90).", "地中海章魚吐司，搭配辣味燉醬、普利亞起司、義大利巴西里及辣椒泡沫（€19.90）。", "octopus 是章魚；spicy 表示有辣味。"],
      ["Bluefin tuna tiramisù, salted mascarpone, liquid salad, carasau bread and coffee powder (€19).", "藍鰭鮪魚提拉米蘇，搭配鹹馬斯卡彭、液態沙拉、薄脆麵包及咖啡粉（€19）。", "bluefin tuna 是藍鰭鮪魚；salted 指鹹味。"],
      ["Bari-style peppered mussels (€17.80).", "巴里式胡椒淡菜（€17.80）。", "peppered 表示以胡椒調味。"],
      ["Gratinated razor clams flavoured with parsley green bread (€18.80).", "巴西里綠麵包碎焗烤蟶子（€18.80）。", "gratinated 指表面焗烤；parsley 是巴西里。"]
    ]
  },
  {
    title: "Da Pietro｜義大利麵與燉飯",
    rows: [
      ["Tagliolini with garlic, oil and chili, scallops and grilled artichokes (€28.80).", "蒜油辣椒細麵，搭配干貝與烤朝鮮薊（€28.80）。", "scallops 是干貝；artichokes 是朝鮮薊。"],
      ["Maccheroni with three shellfish (prawns, lobster, langoustine), Apulian stracciatella and toasted almond flakes (€30.80).", "三種甲殼海鮮通心麵：蝦、龍蝦、海螯蝦，搭配普利亞起司及烤杏仁片（€30.80）。", "shellfish 泛指貝類或甲殼類海鮮；almond 是杏仁。"],
      ["Acquerello risotto ‘alla marinara’, sea urchin flesh and courgette flowers (€32.80).", "海鮮風味燉飯，搭配海膽肉與櫛瓜花（€32.80）。", "sea urchin 是海膽；courgette 是英式英文的櫛瓜。"],
      ["Squid-ink ravioli filled with roasted calamari, ‘scapece’-style courgette cream and black truffle (€35).", "墨魚汁義大利餃包烤魷魚，搭配櫛瓜醬與黑松露（€35）。", "squid ink 是墨魚汁；filled with 表示內餡為。"],
      ["Orecchiette with razor clams, dried fava bean purée and spinach (€27.80).", "蟶子耳朵麵，搭配乾蠶豆泥與菠菜（€27.80）。", "fava bean 是蠶豆；purée 是泥狀醬。"],
      ["Conchiglie with monkfish, seasonal mushrooms and saffron pesto (€28.80).", "貝殼麵搭配鮟鱇魚、時令蘑菇與番紅花青醬（€28.80）。", "monkfish 是鮟鱇魚；seasonal 是當季的。"],
      ["Mushroom soup, pumpkin fondant, thyme-seared scallops (€25.50).", "蘑菇湯，搭配軟燉南瓜及百里香香煎干貝（€25.50）。", "thyme 是百里香；seared 表示煎至表面上色。"],
      ["Rigatoni with pink prawns, burrata cream and semi-dried tomato (€26.80).", "粉紅蝦管麵，搭配布拉塔奶醬及半乾番茄（€26.80）。", "prawns 是蝦；semi-dried 是半乾燥的。"],
      ["Spaghetti with black truffle carbonara (€31.80).", "黑松露卡邦尼義大利麵（€31.80）。", "black truffle 是黑松露；carbonara 是羅馬式蛋起司醬。"],
      ["Orecchiette with Bari-style three-meat ragù (beef, lamb and veal, slow cooked for six hours) (€26.90).", "巴里式三種肉慢燉醬耳朵麵：牛肉、羊肉與小牛肉慢煮六小時（€26.90）。", "veal 是小牛肉；slow cooked 是慢煮。"]
    ]
  },
  {
    title: "Da Pietro｜魚、肉與甜點",
    rows: [
      ["Double-cooked and grilled octopus, dehydrated olive caviar, burrata fondue and garden vegetables (€38.80).", "雙重烹調後炭烤章魚，搭配橄欖、布拉塔起司醬及時蔬（€38.80）。", "grilled 是烤製；dehydrated 是脫水的。"],
      ["Pietro’s fritto misto (calamari, octopus, razor clams, scallop) and romaine salad (XL €29.90; XXL €34.90).", "綜合炸海鮮：魷魚、章魚、蟶子與干貝，搭配蘿蔓生菜（XL €29.90；XXL €34.90）。", "fritto misto 是義式綜合炸物；romaine 是蘿蔓生菜。"],
      ["Baked sea bass fillet in a Piedmont hazelnut crust, steamed clams and a basil vegetable garden (€39.90).", "榛果脆皮烤海鱸魚排，搭配蒸蛤蜊及羅勒蔬菜（€39.90）。", "hazelnut crust 是榛果外殼；steamed 是蒸製。"],
      ["Bluefin tuna steak in oil seared rare, sautéed mushrooms and basil pesto (€38.80).", "油封微生藍鰭鮪魚排，搭配炒蘑菇與羅勒青醬（€38.80）。", "rare 表示熟度偏生；basil pesto 是羅勒青醬。"],
      ["Bari-style fish soup (nine types of fish and seafood) (€47.80).", "巴里式魚湯，含九種魚與海鮮（€47.80）。", "seafood 包含魚貝及其他海產。"],
      ["Beef fillet (approx. 220g), seasonal mushrooms, black truffle ‘sandy’ potatoes and Apulian wine reduction (€39.80).", "約 220 克牛菲力，搭配時令蘑菇、黑松露馬鈴薯與普利亞紅酒濃縮醬（€39.80）。", "approx. 是 approximately 的縮寫，表示約略。"],
      ["Grilled beef tomahawk, vegetables and potatoes (€89.90 for 2 people, approx. 1.1 kg).", "戰斧牛排搭配蔬菜與馬鈴薯，兩人份約 1.1 公斤（€89.90）。", "for 2 people 表示兩人份；tomahawk 指戰斧牛排。"],
      ["Classic coffee tiramisù with ladyfinger biscuits (€11).", "經典咖啡提拉米蘇佐手指餅乾（€11）。", "ladyfinger biscuits 是手指餅乾。"],
      ["Sicilian cannoli with sweet sheep’s-milk ricotta, crushed pistachios, candied fruit and hazelnuts (€11.80).", "西西里甜筒酥餅，內有甜羊奶瑞可塔、碎開心果、蜜餞及榛果（€11.80）。", "candied fruit 是蜜餞；pistachios 是開心果。"],
      ["Panna cotta with honey, cinnamon and pear (€10.80).", "蜂蜜、肉桂與梨子奶酪（€10.80）。", "cinnamon 是肉桂；pear 是梨子。"],
      ["Selection of ice creams and sorbets: one scoop €2.60; three scoops €7.80.", "冰淇淋與雪酪：一球 €2.60；三球 €7.80。", "scoop 是冰淇淋的球數；sorbet 是雪酪。"]
    ]
  },
  {
    title: "套餐與酒單｜閱讀規則",
    rows: [
      ["Fish tasting menu: appetizer, starter, pasta, fish and dessert; drinks not included.", "海鮮品嚐套餐：開胃菜、前菜、義大利麵、魚料理及甜點；不含飲料。", "tasting menu 是品嚐套餐；drinks not included 表示飲料另計。"],
      ["This menu is served for the whole table only.", "此套餐僅提供整桌一同點用。", "whole table 指同桌所有人，點餐前應確認。"],
      ["In Italy we do not eat pasta or risotto as a side dish. Instead, ask us for a side of vegetables, potatoes or a salad.", "在義大利，義大利麵或燉飯不作為配菜；可另點蔬菜、馬鈴薯或沙拉。", "side dish 是配菜；instead 表示改為。"],
      ["All our dishes may contain allergens; for more information, please ask our floor staff for our allergen document.", "所有餐點可能含過敏原；如需更多資訊，請向服務人員索取過敏原資料。", "allergens 是過敏原；有嚴重過敏時應直接向店員確認。"],
      ["All our prices include tax and service.", "所有價格均含稅與服務費。", "tax 是稅；service 指服務費。"],
      ["White, rosé or red wine by the glass (12.5 cl, €7.50).", "杯裝白酒、粉紅酒或紅酒（12.5 厘升，€7.50）。", "by the glass 是杯裝；rosé 是粉紅酒。"],
      ["Still water (75 cl, €6); sparkling water (100 cl, €7.20).", "無氣礦泉水（75 厘升，€6）；氣泡水（100 厘升，€7.20）。", "still water 是無氣水；sparkling water 是氣泡水。"],
      ["Please ask the staff for the wine vintage.", "請向服務人員詢問葡萄酒年份。", "vintage 指葡萄採收年份；酒單列有產區、酒款及瓶裝價格。"]
    ]
  },
  {
    title: "Hostellerie de Levernois｜法式菜單",
    rows: [
      ["Ham parsley terrine, mustard cream (€18).", "火腿巴西里凍佐芥末奶油醬（€18）。", "terrine 是法式陶罐肉凍；mustard 是芥末。"],
      ["Grilled piece of beef, fries, salad and béarnaise sauce (for 2, €140).", "烤牛肉搭配薯條、沙拉與貝亞恩醬（兩人份 €140）。", "for 2 是兩人份；béarnaise 是奶油蛋黃香草醬。"],
      ["Pike perch cake, risotto and lobster sauce (for 2, €70).", "梭鱸魚糕、燉飯與龍蝦醬（兩人份 €70）。", "pike perch 是梭鱸；lobster sauce 是龍蝦醬。"],
      ["Einkorn risotto, yellow wine sauce (€28).", "單粒小麥燉飯搭配黃酒醬（€28）。", "einkorn 是單粒小麥；yellow wine 是黃酒風味葡萄酒。"],
      ["Cheese plate (€12); chocolate and coffee cake (€12); chestnut, blackcurrant and vanilla tartlet (€12).", "起司盤、巧克力咖啡蛋糕或栗子黑醋栗香草小塔，各 €12。", "blackcurrant 是黑醋栗；tartlet 是小塔。"],
      ["Floating island with vanilla cream and caramelized dried fruits (for 2, €26; extra €3 per menu).", "香草奶醬浮島甜點佐焦糖乾果（兩人份 €26；套餐加價 €3）。", "floating island 是蛋白霜搭配奶醬的法式甜點；extra 表示加價。"],
      ["Children’s menu (€22): fish, steak, chicken or pasta with Bolognese sauce; choice of side dish; homemade ice cream.", "兒童餐 €22：魚、牛排、雞肉或肉醬義大利麵，搭配自選配菜與手工冰淇淋。", "choice of side dish 表示配菜可選；homemade 是自製的。"],
      ["Choice of side dish: fries, pasta or vegetables.", "配菜可選薯條、義大利麵或蔬菜。", "choice of 表示可從列出的選項中選擇。"]
    ]
  },
  {
    title: "Café Lapérouse｜英文點餐實例",
    rows: [
      ["Gratinated onion soup (€16).", "焗烤洋蔥湯（€16）。", "gratinated 表示表面焗烤上色。"],
      ["Sea bream tartare with yuzu (€22).", "柚子鯛魚塔塔（€22）。", "sea bream 是鯛魚；tartare 通常是生魚切碎料理。"],
      ["Six large Burgundy snails in their shells, parsley butter (€24).", "六顆帶殼勃根地大蝸牛佐巴西里奶油（€24）。", "in their shells 表示帶殼；parsley butter 是巴西里奶油。"],
      ["Avocado, feta and fresh herbs on grilled country bread (€17).", "烤鄉村麵包搭配酪梨、菲達起司與新鮮香草（€17）。", "feta 是菲達起司；herbs 是香草。"],
      ["Caesar salad, grilled chicken, parmesan shavings (€26).", "凱薩沙拉、烤雞肉與帕瑪森起司薄片（€26）。", "grilled chicken 是烤雞；shavings 是薄片。"],
      ["Fish-and-chips-style goujonnettes, tartare sauce, matchstick fries (€25).", "炸魚條佐塔塔醬與細薯條（€25）。", "tartare sauce 是塔塔醬；matchstick fries 是細薯條。"],
      ["Lapérouse beef tartare, matchstick fries: raw or seared (€25).", "牛肉塔塔搭配細薯條，可選生食或表面煎過（€25）。", "raw 是生的；seared 是表面煎過。"],
      ["Sea bass fillet, sauce vierge, mesclun salad (€35).", "海鱸魚排佐清爽番茄橄欖油醬與綜合嫩葉沙拉（€35）。", "sea bass fillet 是海鱸魚排；mesclun 是綜合嫩葉。"],
      ["Chicken supreme, morel cream, mashed potatoes (€35).", "雞胸肉佐羊肚菌奶油醬與馬鈴薯泥（€35）。", "morel 是羊肚菌；mashed potatoes 是馬鈴薯泥。"],
      ["Royal rum baba, whipped cream (€16).", "蘭姆酒巴巴蛋糕佐鮮奶油（€16）。", "rum 是蘭姆酒；whipped cream 是鮮奶油。"],
      ["Profiterole, vanilla ice cream, chocolate sauce (€16).", "泡芙搭配香草冰淇淋與巧克力醬（€16）。", "profiterole 是小泡芙。"],
      ["A drink, a main and a dessert (€18; for children under 12).", "兒童餐含飲料、主餐與甜點（12 歲以下，€18）。", "main 是主餐；under 12 指未滿 12 歲。"],
      ["Net prices in euros, taxes and service included. Allergen list on request.", "價格為歐元淨價，含稅及服務費；可要求提供過敏原清單。", "on request 表示可向店家索取。"]
    ]
  }
);

window.LEARNING_DATA.examples.push(...extraMenuExamples);
