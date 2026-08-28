import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const products = [
  // CAKES CATEGORY - 6 cakes
  {
    name: "Triple Layer Chocolate Cake",
    category: "cakes",
    description: "Rich triple layer chocolate cake with chocolate ganache",
    price: 55,
    flavor: ["chocolate"],
    weight: "1.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/products/triple-layer_720x.jpg?v=1686309534", publicId: "cake1" }],
    inStock: true,
    preparationTime: 24,
    ratings: 4.9,
    videoUrl: "https://youtu.be/Y_WlnQHW5Kw",
    videoType: "youtube"
  },
  {
    name: "Confetti Celebration Cake",
    category: "cakes",
    description: "Colorful confetti cake perfect for celebrations",
    price: 48,
    flavor: ["vanilla", "strawberry"],
    weight: "1kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "graduation"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/confetticake_1_720x.jpg?v=1693997851", publicId: "cake2" }],
    inStock: true,
    preparationTime: 24,
    ratings: 4.8
  },
  {
    name: "Bento Cake Special",
    category: "cakes",
    description: "Personalized bento cake with custom message",
    price: 35,
    flavor: ["vanilla", "chocolate", "strawberry"],
    weight: "0.5kg",
    dietaryInfo: ["vegetarian", "eggless"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/Bentocakeyou_meimage1_720x.png?v=1769514612", publicId: "cake3" }],
    inStock: true,
    preparationTime: 48,
    ratings: 4.7
  },
  {
    name: "Caramel Crunch Cake",
    category: "cakes",
    description: "Delicious caramel cake with crunchy topping",
    price: 52,
    flavor: ["vanilla", "carrot"],
    weight: "1kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/products/caramelcrunchcake_720x.jpg?v=1668509678", publicId: "cake4" }],
    inStock: true,
    preparationTime: 24,
    ratings: 4.9
  },
  {
    name: "New Chocolate Fantasy",
    category: "cakes",
    description: "Premium chocolate cake with rich dark chocolate",
    price: 58,
    flavor: ["chocolate"],
    weight: "1.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary", "eid"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/newchocolatecake_720x.png?v=1775043340", publicId: "cake5" }],
    inStock: true,
    preparationTime: 24,
    ratings: 5.0
  },
  {
    name: "Milk Chocolate Dream",
    category: "cakes",
    description: "Smooth milk chocolate cake with creamy filling",
    price: 50,
    flavor: ["chocolate"],
    weight: "1kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/milkchocolatecake_0fc0df9c-13f5-43c5-8043-7f7ea263f130_720x.jpg?v=1686309574", publicId: "cake6" }],
    inStock: true,
    preparationTime: 24,
    ratings: 4.8
  },
  
  // PASTRIES CATEGORY - 6 pastries
  {
    name: "Valentine Cupcakes",
    category: "pastries",
    description: "Special heart-shaped cupcakes for loved ones",
    price: 25,
    flavor: ["vanilla", "strawberry", "chocolate"],
    weight: "0.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/products/V-daycupcakes_720x.jpg?v=1769254592", publicId: "pastry1" }],
    inStock: true,
    preparationTime: 12,
    ratings: 4.9
  },
  {
    name: "Cupcake Box (4 pcs)",
    category: "pastries",
    description: "Assorted cupcakes box - perfect for sharing",
    price: 28,
    flavor: ["vanilla", "chocolate", "strawberry", "red-velvet"],
    weight: "0.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "eid"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/cupcakes_box_of_4_image_1_720x.png?v=1752213892", publicId: "pastry2" }],
    inStock: true,
    preparationTime: 12,
    ratings: 4.8
  },
  {
    name: "Callebaut Chocolate Tart",
    category: "pastries",
    description: "Premium Belgian chocolate tart",
    price: 32,
    flavor: ["chocolate"],
    weight: "0.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/products/callebautchocolatetart_720x.jpg?v=1655985267", publicId: "pastry3" }],
    inStock: true,
    preparationTime: 12,
    ratings: 4.9
  },
  {
    name: "Strawberry Tart",
    category: "pastries",
    description: "Fresh strawberry tart with creamy filling",
    price: 30,
    flavor: ["strawberry"],
    weight: "0.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/StrawberrytartImage1_720x.png?v=1770027596", publicId: "pastry4" }],
    inStock: true,
    preparationTime: 12,
    ratings: 4.8
  },
  {
    name: "Lemon Fresh Cake",
    category: "pastries",
    description: "Zesty lemon cake with citrus frosting",
    price: 42,
    flavor: ["lemon"],
    weight: "1kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/products/lemon-cake_720x.jpg?v=1641202633", publicId: "pastry5" }],
    inStock: true,
    preparationTime: 24,
    ratings: 4.7
  },
  {
    name: "Chocolate Cupcake Box",
    category: "pastries",
    description: "6 decadent chocolate cupcakes",
    price: 35,
    flavor: ["chocolate"],
    weight: "0.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["birthday", "eid"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/1_6ab5356f-f26a-4419-b88f-d7570802dc26_720x.png?v=1778823296", publicId: "pastry6" }],
    inStock: true,
    preparationTime: 12,
    ratings: 4.9
  },
  
  // GIFTS CATEGORY - 9 gift items with your images
  {
    name: "Premium Chocolate Gift Box",
    category: "gifts",
    description: "Elegant gift box with assorted chocolates",
    price: 45,
    occasion: ["eid", "anniversary", "birthday"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/2_82302abd-9529-4c54-9dd6-3a802aa317c7_720x.png?v=1778824000", publicId: "gift1" }],
    inStock: true,
    ratings: 4.9
  },
  {
    name: "Luxury Gift Hamper",
    category: "gifts",
    description: "Complete luxury gift hamper for special occasions",
    price: 89,
    occasion: ["eid", "anniversary", "wedding"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/1b_720x.jpg?v=1778832497", publicId: "gift2" }],
    inStock: true,
    ratings: 5.0
  },
  {
    name: "Shalimar Pink Collection",
    category: "gifts",
    description: "Beautiful pink gift box - 16 pieces",
    price: 65,
    occasion: ["eid", "anniversary", "birthday"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/Shalimarpink16pc_720x.png?v=1778824455", publicId: "gift3" }],
    inStock: true,
    ratings: 4.8
  },
  {
    name: "Willow Weave Gift Box",
    category: "gifts",
    description: "Elegant willow weave design gift box",
    price: 55,
    occasion: ["eid", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/willow_weave_image_2_720x.png?v=1764569314", publicId: "gift4" }],
    inStock: true,
    ratings: 4.7
  },
  {
    name: "Tan Leather Box - 42 Pcs",
    category: "gifts",
    description: "Premium leather box with 42 chocolate pieces",
    price: 129,
    occasion: ["eid", "wedding", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/TanLeatherBox_42Pcs_1080x_8774872e-06d1-4b93-bd91-d69fe123f333_720x.jpg?v=1769164258", publicId: "gift5" }],
    inStock: true,
    ratings: 5.0
  },
  {
    name: "Elegant Gold Collection",
    category: "gifts",
    description: "Gold-themed premium chocolate collection",
    price: 75,
    occasion: ["eid", "anniversary"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/1_90d6340f-cf56-4e74-be53-0c4878129c9b_720x.png?v=1778823419", publicId: "gift6" }],
    inStock: true,
    ratings: 4.9
  },
  {
    name: "Royal Blue Gift Set",
    category: "gifts",
    description: "Elegant blue gift set for special occasions",
    price: 85,
    occasion: ["eid", "birthday", "anniversary"],
   images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/1_71fd6a4c-ada6-4dcf-9135-215f3d3e0083_720x.png?v=1778823492", publicId: "gift9" }],
    inStock: true,
    ratings: 4.8
  },
  {
    name: "Deluxe Chocolate Selection",
    category: "gifts",
    description: "Assorted premium chocolates in gift box",
    price: 49,
    occasion: ["eid", "birthday"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/1_a7ac3465-78c6-4432-86b3-a9d2495b8f5f_720x.png?v=1778824121", publicId: "gift8" }],
    inStock: true,
    ratings: 4.8
  },
 
{
  name: "Signature Gift Collection",
  category: "gifts",
  description: "Signature collection premium gift box",
  price: 95,
  occasion: ["eid", "wedding", "anniversary"],
  images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/1_71fd6a4c-ada6-4dcf-9135-215f3d3e0083_720x.png?v=1778823492", publicId: "gift9" }],
  inStock: true,
  ratings: 4.9
},
  
  // CUSTOM CAKES - with videos
  {
    name: "Custom Birthday Cake",
    category: "custom-cakes",
    description: "Fully customizable birthday cake with your design",
    price: 85,
    flavor: ["vanilla", "chocolate", "strawberry", "red-velvet"],
    weight: "2kg",
    dietaryInfo: ["vegetarian", "eggless", "gluten-free"],
    occasion: ["birthday"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/confetticake_1_720x.jpg?v=1693997851", publicId: "custom1" }],
    videoUrl: "https://youtu.be/QaIdFuuBwIY",
    videoType: "youtube",
    inStock: true,
    preparationTime: 48,
    ratings: 4.9
  },
  {
    name: "Eid Special Cake",
    category: "custom-cakes",
    description: "Special Eid Mubarak themed cake",
    price: 75,
    flavor: ["vanilla", "chocolate", "red-velvet"],
    weight: "1.5kg",
    dietaryInfo: ["vegetarian"],
    occasion: ["eid"],
    images: [{ url: "https://www.lalschocolates.com/cdn/shop/files/newchocolatecake_720x.png?v=1775043340", publicId: "custom2" }],
    videoUrl: "https://youtu.be/UCDN370mf9U?si=A6XSQ2iYVTI7eR17",
    videoType: "youtube",
    inStock: true,
    preparationTime: 48,
    ratings: 5.0
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    await User.deleteMany();
    await Product.deleteMany();
    
    // Create admin user
    const hashedAdminPassword = await bcrypt.hash("admin123", 10);
    await User.create({
      name: "Admin User",
      email: "admin@bakery.com",
      password: hashedAdminPassword,
      phone: "03701791047",
      address: {
        street: "Main Street",
        city: "Lahore",
        postalCode: "54000"
      },
      role: "admin"
    });
    
    // Create regular user
    const hashedUserPassword = await bcrypt.hash("user123", 10);
    await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: hashedUserPassword,
      phone: "03001234567",
      address: {
        street: "User Street",
        city: "Lahore",
        postalCode: "54000"
      },
      role: "user"
    });
    
    // Insert products
    await Product.insertMany(products);
    
    console.log("✅ Database seeded successfully!");
    console.log("\n📝 Admin Credentials:");
    console.log("   Email: admin@bakery.com");
    console.log("   Password: admin123");
    console.log("   WhatsApp: 03701791047");
    console.log("\n📝 User Credentials:");
    console.log("   Email: john@example.com");
    console.log("   Password: user123");
    console.log(`\n🎂 Products added: ${products.length}`);
    console.log(`   - Cakes: 6`);
    console.log(`   - Pastries: 6`);
    console.log(`   - Gifts: 9`);
    console.log(`   - Custom Cakes: 2`);
    
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();