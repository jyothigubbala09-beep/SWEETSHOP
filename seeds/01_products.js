import bcrypt from "bcryptjs";

export async function seed(knex) {
  // Clear any existing data in dependent tables first
  await knex("notifications").del();
  await knex("payments").del();
  await knex("order_items").del();
  await knex("orders").del();
  await knex("products").del();
  await knex("users").del();

  const hashedAdminPassword = await bcrypt.hash("SMS_Owner_2026!", 10);
  const hashedCustomerPassword = await bcrypt.hash("customer_pwd_2026", 10);

  // Insert seed users
  await knex("users").insert([
    {
      id: "usr-admin",
      email: "prakasha.kg22@gmail.com",
      name: "Owner Admin",
      role: "Admin",
      phone_number: "9448846778",
      password: hashedAdminPassword,
      is_verified: true
    },
    {
      id: "usr-customer",
      email: "customer@manjunathasweets.com",
      name: "Ramesh Gowda",
      role: "User",
      phone_number: "9876543210",
      password: hashedCustomerPassword,
      is_verified: true
    }
  ]);

  // Insert the 15 new products
  const seedProductsList = [
    {
      id: "prod-mysore-pak",
      name: "Mysore Pak",
      description: "Traditional royal sweet of Karnataka made with pure aromatic cow ghee, premium gram flour, and sugar. Melt-in-the-mouth texture.",
      price: 1000.00,
      category: "Mysore Sweets",
      image_url: "https://media.istockphoto.com/id/1219615639/photo/mysore-pak.jpg?s=612x612&w=0&k=20&c=WuBgA9LHfxOGxbAw681r7HouvGY1vj7Lcvu6AtIZiD8=",
      is_available: true,
      stock: 50
    },
    {
      id: "prod-badam-halwa",
      name: "Badam Halwa",
      description: "Rich, slow-cooked almond paste with pure ghee, saffron, and cardamoms. A pure royal treat.",
      price: 1000.00,
      category: "Mysore Sweets",
      image_url: "https://media.istockphoto.com/id/1310476709/photo/indian-mithai-gajar-ka-halwa-halva-or-carrot-pudding-halua-made-of-grated-carrots-cream.jpg?s=612x612&w=0&k=20&c=6vMAZqkjCGVRvkD4r9vXlfAbaZTiN9OeYDTSouPmURY=",
      is_available: true,
      stock: 35
    },
    {
      id: "prod-kaaju-barfi",
      name: "Kaaju Barfi",
      description: "Premium diamond-shaped cashew fudge, classic design finished with edible silver leaf.",
      price: 1200.00,
      category: "Festival Specials",
      image_url: "https://media.istockphoto.com/id/506625143/photo/kaju-katli-3.jpg?s=612x612&w=0&k=20&c=q4p0oAhCLNdEeKm8kArRcX7jKgJSmB_HaRzD5_nV7Lg=",
      is_available: true,
      stock: 60
    },
    {
      id: "prod-badam-barfi",
      name: "Badam Barfi",
      description: "Delectable diamond fudge prepared from blanched premium almonds and sweetened to perfection.",
      price: 800.00,
      category: "Festival Specials",
      image_url: "https://media.istockphoto.com/id/1265568177/photo/indian-sweet-food-badam-barfi-on-white-background.jpg?s=612x612&w=0&k=20&c=njMIZm7BXTZbIQT41YtPRW_xxEJt6cnj8JA7hk44Sac=",
      is_available: true,
      stock: 45
    },
    {
      id: "prod-milk-cake",
      name: "Milk Cake",
      description: "Granulated sweet milk fudge caramelized slowly under gentle heat, rich in flavor.",
      price: 800.00,
      category: "Festival Specials",
      image_url: "https://media.istockphoto.com/id/629256436/photo/chocolate-caramel-cracker-bars.jpg?s=612x612&w=0&k=20&c=2WJPqhJJPGjYnVOLmRlIA9a65x2VzEjtRzrOB9UqvbY=",
      is_available: true,
      stock: 40
    },
    {
      id: "prod-pista-barfi",
      name: "Pista Barfi",
      description: "Rich and nutty pistachio diamond fudge, prepared with premium pistachios.",
      price: 600.00,
      category: "Festival Specials",
      image_url: "https://media.istockphoto.com/id/1310476281/photo/indian-sweet-kaju-diamond-barfi-or-burfi-made-of-dry-fruits-like-badam-kaaju-mava-cashew-nuts.jpg?s=612x612&w=0&k=20&c=CCHEr04ExLIe-XDM5w1Q5OZmjJkO0fyZmAx_36_GDsA=",
      is_available: true,
      stock: 30
    },
    {
      id: "prod-kalakand",
      name: "Kalakand",
      description: "Traditional soft and grainy milk cake sweet, delicately flavored with cardamom.",
      price: 600.00,
      category: "Mysore Sweets",
      image_url: "https://media.istockphoto.com/id/521249695/photo/habshi-halwa-6.jpg?s=612x612&w=0&k=20&c=w1KJRcghi4tGHRBYa8cfNsHCJM1E3zu07Az_jZkS9YE=",
      is_available: true,
      stock: 25
    },
    {
      id: "prod-dry-fruit-sweet",
      name: "Dry Fruit Sweet",
      description: "Healthy and sugar-free sweet bite made with premium dates, figs, and toasted nuts.",
      price: 600.00,
      category: "Gift Boxes",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS79ogEf0VfMkGrzYVTAa68S8TcaIfMTK9tchkmPyBCAA&s=10",
      is_available: true,
      stock: 30
    },
    {
      id: "prod-badusha",
      name: "Badusha",
      description: "Soft, flaky, and layered traditional sweet pastry glazed in pure sugar syrup.",
      price: 500.00,
      category: "Mysore Sweets",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnvdGfdqWKe-ZHoNwLVkRdJgk156ae12WBQhZU4EkNzA&s=10",
      is_available: true,
      stock: 35
    },
    {
      id: "prod-jangheer",
      name: "Jangheer",
      description: "Crispy and juicy traditional sweet spirals made with black gram batter, fried and soaked in sugar syrup.",
      price: 500.00,
      category: "Mysore Sweets",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLqvUyi1MmE58jEG5y_TD79D9vTcVm3EucPM0Je3sNvw&s=10",
      is_available: true,
      stock: 30
    },
    {
      id: "prod-laddu",
      name: "Laddu",
      description: "Traditional hand-rolled sweet balls of gram flour pearls cooked with ghee and cardamom.",
      price: 500.00,
      category: "Festival Specials",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2VGHNEjZrn00_2qeU0J9pYIjy1dR15yI2Y-Xl5rjSPg&s=10",
      is_available: true,
      stock: 50
    },
    {
      id: "prod-jalebi",
      name: "Jalebi",
      description: "Classic fermented batter loops fried golden and soaked in pure hot sugar syrup.",
      price: 400.00,
      category: "Mysore Sweets",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjPgz4_VHsNQl6RvvobM_xCqdCYo5TRSQjhwZe0WsM8w&s=10",
      is_available: true,
      stock: 40
    },
    {
      id: "prod-dry-jamun",
      name: "Dry Jamun",
      description: "Classic fried milk solids dumplings coated in sugar crystals instead of syrup.",
      price: 30.00,
      category: "Festival Specials",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxZguvvKWH_a0gSqOTo0Yprx-YPwNCEk3jjQXZsYAQdQ&s=10",
      is_available: true,
      stock: 100
    },
    {
      id: "prod-gulab-jamun",
      name: "Gulab Jamun",
      description: "Soft, golden-fried milk solids balls soaked in cardamom and rose flavored sugar syrup.",
      price: 30.00,
      category: "Festival Specials",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxsTeVDvYfCNMarzBglhYG2i9yR1a2XGvkXKTmr9zjGA&s=10",
      is_available: true,
      stock: 100
    },
    {
      id: "prod-dumroot-special",
      name: "Dumroot Special",
      description: "Famous Ashgourd Dumroot Halwa prepared with grated winter melon, khoya, ghee, saffron, and cashew nuts. Available only on Saturdays from 12:00 PM onwards.",
      price: 550.00,
      category: "Festival Specials",
      image_url: "/sweet_box.png",
      is_available: true,
      stock: 30
    }
  ];

  const productsWithWeights = seedProductsList.map(p => ({
    ...p,
    price_250g: p.price * 0.25,
    price_500g: p.price * 0.5,
    price_750g: p.price * 0.75,
    price_1000g: p.price
  }));

  await knex("products").insert(productsWithWeights);
}
