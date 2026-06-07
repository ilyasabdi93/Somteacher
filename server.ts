import express, { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { initialProducts } from "./src/initialProducts.js";
import { Product, Review, User, Order, AppNotification } from "./src/types.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "15mb" }));

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

// Types for DB file structure
interface DatabaseState {
  products: Product[];
  reviews: Review[];
  users: User[];
  orders: Order[];
  notifications: AppNotification[];
}

// Generate default mock reviews
const defaultReviews: Review[] = [
  { id: "rev-1", productId: "prod-apple-iphone15", name: "Cabdi Raxmaan", rating: 5, comment: "Waa telephone aad u fiican, awoodiisa iyo kamaradiisa waa heer sare! Aad ayaan ugu qancay.", date: "2026-06-01" },
  { id: "rev-2", productId: "prod-apple-iphone15", name: "Sarah Smith", rating: 4, comment: "Premium device, extremely snappy. The telemetry and design feels top notch.", date: "2026-06-03" },
  { id: "rev-3", productId: "prod-samsung-s24", name: "Muna Cali", rating: 5, comment: "Galaxy AI-ga ayaa aad ii cajabiyey. S-pen-ka wuxuu ii fududeeyay qoraalka.", date: "2026-05-28" },
  { id: "rev-4", productId: "prod-tecno-camon30", name: "Guled Nuur", rating: 5, comment: "Waa laba jibaar ka raqiisan Iphone-ka haddana sawirkiisu waa mid layaab leh.", date: "2026-06-05" },
  { id: "rev-5", productId: "prod-infinix-note40", name: "Faadumo Ismaaciil", rating: 4, comment: "Qiimaha iyo awoodiisa aad bay isu leeyihiin. Dallacaadda degdegga ah waa feature cajiib ah.", date: "2026-06-02" },
];

const defaultNotifications: AppNotification[] = [
  { id: "notif-1", titleEn: "Welcome to SomTech", titleSo: "Ku Soo Dhawaada SomTech", messageEn: "Enjoy premium deals on the latest tech gadgets with fast Somali shipping.", messageSo: "Ku raaxayso qiimo dhimis sare oo salka ku haysa qalabka ugu dambeeyay iyo gaarsiin degdeg ah dalka oo dhan.", type: "success", date: "2026-06-07T12:00:00Z", read: false },
  { id: "notif-2", titleEn: "New Product Alert!", titleSo: "Alaab Cusub Oo Timid", messageEn: "Apple MacBook Pro M3 is now in stock with special 5% discount.", messageSo: "Apple MacBook Pro M3 ayaa hadda diyaar ku ah dukaanka oo leh 5% oo dhimis gaar ah.", type: "info", date: "2026-06-07T14:30:00Z", read: false },
];

// Helper to load database state
function loadDatabase(): DatabaseState {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse database, resetting.", e);
    }
  }

  // Fresh setup fallback
  const defaultState: DatabaseState = {
    products: initialProducts,
    reviews: defaultReviews,
    users: [
      { id: "user-admin", name: "Admin SomTech", email: "abdimunasar33@gmail.com", role: "admin", phone: "+252615123456", joinedAt: "2026-05-01" },
      { id: "user-customer", name: "Abdi Munasar", email: "customer@example.com", role: "customer", phone: "+252615999888", joinedAt: "2026-06-01" }
    ],
    orders: [
      { id: "order-1", userId: "user-customer", customerName: "Abdi Munasar", customerEmail: "customer@example.com", items: [{ productId: "prod-apple-iphone15", name: "Apple iPhone 15 Pro Max", price: 1199, quantity: 1, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=60" }], total: 1199, status: "delivered", address: "Mogadishu, Somalia", phone: "+252615999888", date: "2026-06-05" },
      { id: "order-2", userId: "user-customer", customerName: "Abdi Munasar", customerEmail: "customer@example.com", items: [{ productId: "prod-tecno-camon30", name: "Tecno Camon 30 Premier", price: 449, quantity: 2, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=60" }], total: 898, status: "pending", address: "Hargeisa, Somaliland", phone: "+252615999888", date: "2026-06-07" },
    ],
    notifications: defaultNotifications
  };
  saveDatabase(defaultState);
  return defaultState;
}

// Helper to save database state
function saveDatabase(state: DatabaseState) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch (e) {
    console.error("Failed to save database file", e);
  }
}

// Lazy load Gemini AI Studio clients
let googleGenAI: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!googleGenAI) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    googleGenAI = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return googleGenAI;
}

// --- API ROUTES ---

// 1. PRODUCTS
app.get("/api/products", (req: Request, res: Response) => {
  const db = loadDatabase();
  res.json(db.products);
});

app.post("/api/products", (req: Request, res: Response) => {
  const db = loadDatabase();
  const newProduct: Product = {
    id: `prod-${Date.now()}`,
    name: req.body.name || "Unnamed Product",
    nameSo: req.body.nameSo || req.body.name,
    description: req.body.description || "",
    descriptionSo: req.body.descriptionSo || "",
    price: Number(req.body.price) || 0,
    category: req.body.category || "Apple",
    rating: 5.0,
    reviewsCount: 0,
    image: req.body.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    features: req.body.features || [],
    featuresSo: req.body.featuresSo || [],
    stock: Number(req.body.stock) || 10,
    specs: req.body.specs || {},
    specsSo: req.body.specsSo || {}
  };

  db.products.push(newProduct);
  saveDatabase(db);
  res.status(201).json(newProduct);
});

app.put("/api/products/:id", (req: Request, res: Response) => {
  const db = loadDatabase();
  const id = req.params.id;
  const index = db.products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  db.products[index] = {
    ...db.products[index],
    name: req.body.name ?? db.products[index].name,
    nameSo: req.body.nameSo ?? db.products[index].nameSo,
    description: req.body.description ?? db.products[index].description,
    descriptionSo: req.body.descriptionSo ?? db.products[index].descriptionSo,
    price: req.body.price !== undefined ? Number(req.body.price) : db.products[index].price,
    category: req.body.category ?? db.products[index].category,
    image: req.body.image ?? db.products[index].image,
    stock: req.body.stock !== undefined ? Number(req.body.stock) : db.products[index].stock,
    features: req.body.features ?? db.products[index].features,
    featuresSo: req.body.featuresSo ?? db.products[index].featuresSo,
    specs: req.body.specs ?? db.products[index].specs,
    specsSo: req.body.specsSo ?? db.products[index].specsSo,
  };

  saveDatabase(db);
  res.json(db.products[index]);
});

app.delete("/api/products/:id", (req: Request, res: Response) => {
  const db = loadDatabase();
  const id = req.params.id;
  const filtered = db.products.filter(p => p.id !== id);

  if (db.products.length === filtered.length) {
    return res.status(404).json({ error: "Product not found" });
  }

  db.products = filtered;
  saveDatabase(db);
  res.json({ success: true, message: "Product deleted" });
});


// 2. REVIEWS
app.get("/api/products/:id/reviews", (req: Request, res: Response) => {
  const db = loadDatabase();
  const id = req.params.id;
  const reviews = db.reviews.filter(r => r.productId === id);
  res.json(reviews);
});

app.post("/api/products/:id/reviews", (req: Request, res: Response) => {
  const db = loadDatabase();
  const productId = req.params.id;

  const newReview: Review = {
    id: `rev-${Date.now()}`,
    productId,
    name: req.body.name || "Anon",
    rating: Number(req.body.rating) || 5,
    comment: req.body.comment || "",
    date: new Date().toISOString().split("T")[0]
  };

  db.reviews.push(newReview);

  // Re-calculate product ratings and reviews count
  const matchingReviews = db.reviews.filter(r => r.productId === productId);
  const avgRating = matchingReviews.reduce((sum, r) => sum + r.rating, 0) / matchingReviews.length;

  const productIndex = db.products.findIndex(p => p.id === productId);
  if (productIndex !== -1) {
    db.products[productIndex].rating = parseFloat(avgRating.toFixed(1));
    db.products[productIndex].reviewsCount = matchingReviews.length;
  }

  saveDatabase(db);
  res.status(201).json(newReview);
});


// 3. AUTH / USERS
app.post("/api/users/signup", (req: Request, res: Response) => {
  const db = loadDatabase();
  const { name, email, password, phone } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  const existingUser = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(400).json({ error: "Email is already registered" });
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    name,
    email,
    role: "customer", // standard signup produces standard customers
    phone,
    joinedAt: new Date().toISOString().split("T")[0],
    avatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(name)}`
  };

  db.users.push(newUser);
  saveDatabase(db);
  res.status(201).json(newUser);
});

app.post("/api/users/login", (req: Request, res: Response) => {
  const db = loadDatabase();
  const { email, password } = req.body;

  // Since we don't store encrypted passwords, any login with matching email works for demonstration
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(404).json({ error: "User or account not found" });
  }

  res.json(user);
});

app.post("/api/users/google-signin", (req: Request, res: Response) => {
  const db = loadDatabase();
  const { name, email, avatar } = req.body;

  let user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    user = {
      id: `user-${Date.now()}`,
      name: name || "Google User",
      email: email,
      role: email === "abdimunasar33@gmail.com" ? "admin" : "customer", // Auto promote the user's requested email to admin
      joinedAt: new Date().toISOString().split("T")[0],
      avatar: avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(email)}`
    };
    db.users.push(user);
    saveDatabase(db);
  }

  res.json(user);
});

app.post("/api/users/reset-password", (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }
  // Simulate successful reset password trigger
  res.json({ success: true, message: "A password reset link has been dispatched." });
});

app.put("/api/users/profile", (req: Request, res: Response) => {
  const db = loadDatabase();
  const { id, name, phone, avatar, role } = req.body;

  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  db.users[index] = {
    ...db.users[index],
    name: name ?? db.users[index].name,
    phone: phone ?? db.users[index].phone,
    avatar: avatar ?? db.users[index].avatar,
    role: role ?? db.users[index].role
  };

  saveDatabase(db);
  res.json(db.users[index]);
});

app.get("/api/users", (req: Request, res: Response) => {
  const db = loadDatabase();
  res.json(db.users);
});


// 4. ORDERS
app.get("/api/orders", (req: Request, res: Response) => {
  const db = loadDatabase();
  const { userId } = req.query;

  if (userId) {
    const userOrders = db.orders.filter(o => o.userId === userId);
    return res.json(userOrders);
  }

  res.json(db.orders);
});

app.post("/api/orders", (req: Request, res: Response) => {
  const db = loadDatabase();
  const { userId, customerName, customerEmail, items, total, address, phone } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Cannot create an empty order" });
  }

  const newOrder: Order = {
    id: `SOM-${Math.floor(100000 + Math.random() * 900000)}`,
    userId: userId || "guest",
    customerName: customerName || "Guest User",
    customerEmail: customerEmail || "guest@example.com",
    items,
    total: Number(total) || 0,
    status: "pending",
    address: address || "Mogadishu, Somalia",
    phone: phone || "+25261000000",
    date: new Date().toISOString().split("T")[0]
  };

  db.orders.push(newOrder);

  // Adjust stock
  for (const item of items) {
    const prodIdx = db.products.findIndex(p => p.id === item.productId);
    if (prodIdx !== -1) {
      db.products[prodIdx].stock = Math.max(0, db.products[prodIdx].stock - item.quantity);
    }
  }

  saveDatabase(db);
  res.status(201).json(newOrder);
});

app.put("/api/orders/:id/status", (req: Request, res: Response) => {
  const db = loadDatabase();
  const id = req.params.id;
  const index = db.orders.findIndex(o => o.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Order not found" });
  }

  db.orders[index].status = req.body.status;
  saveDatabase(db);

  // Trigger automated order update notification
  const titleEn = `Order ${id} Updated`;
  const titleSo = `Dalabkaaga ${id} Waa la Cusboonaysiiyay`;
  const messageEn = `Your order status is now: ${req.body.status.toUpperCase()}`;
  const messageSo = `Heerka dalabkaagu hadda waa: ${req.body.status.toUpperCase()}`;

  db.notifications.unshift({
    id: `notif-${Date.now()}`,
    titleEn,
    titleSo,
    messageEn,
    messageSo,
    type: "info",
    date: new Date().toISOString(),
    read: false
  });
  saveDatabase(db);

  res.json(db.orders[index]);
});


// 5. NOTIFICATIONS
app.get("/api/notifications", (req: Request, res: Response) => {
  const db = loadDatabase();
  res.json(db.notifications);
});

app.post("/api/notifications/read-all", (req: Request, res: Response) => {
  const db = loadDatabase();
  db.notifications = db.notifications.map(n => ({ ...n, read: true }));
  saveDatabase(db);
  res.json({ success: true });
});

app.delete("/api/notifications/:id", (req: Request, res: Response) => {
  const db = loadDatabase();
  db.notifications = db.notifications.filter(n => n.id !== req.params.id);
  saveDatabase(db);
  res.json({ success: true });
});


// 6. ANALYTICS
app.get("/api/analytics", (req: Request, res: Response) => {
  const db = loadDatabase();

  const totalSales = db.orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = db.orders.filter(o => o.status === "pending").length;
  const totalProducts = db.products.length;
  const totalCustomers = db.users.filter(u => u.role === "customer").length;

  // Sales by category
  const salesByCategory: Record<string, number> = {};
  for (const order of db.orders) {
    if (order.status === "cancelled") continue;
    for (const item of order.items) {
      const prod = db.products.find(p => p.id === item.productId);
      const category = prod ? prod.category : "Others";
      salesByCategory[category] = (salesByCategory[category] || 0) + (item.price * item.quantity);
    }
  }

  // Monthly breakdown simulation
  const monthlyRevenue = [
    { month: "Jan", sales: 12000 },
    { month: "Feb", sales: 19000 },
    { month: "Mar", sales: 15000 },
    { month: "Apr", sales: 22000 },
    { month: "May", sales: totalSales * 0.4 },
    { month: "Jun", sales: totalSales * 0.6 }
  ];

  res.json({
    totalSales,
    pendingOrders,
    totalProducts,
    totalCustomers,
    salesByCategory,
    monthlyRevenue,
    recentOrders: db.orders.slice(-5).reverse()
  });
});


// 7. GEMINI MULTI-lingual AI CHATBOT SUPPORT
app.post("/api/chat", async (req: Request, res: Response) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const ai = getGeminiClient();
    const db = loadDatabase();

    // Map catalog products into summaries for the model grounding/context
    const catalogSummary = db.products.map(p => {
      return `Name: ${p.name}, Category: ${p.category}, Price: $${p.price}, Stock: ${p.stock} units, Rating: ${p.rating}. Description: ${p.description} (In Somali: ${p.descriptionSo})`;
    }).join("\n---\n");

    const systemInstruction = `
      You are the SomTech Store AI Virtual Assistant, styled beautifully as a friendly customer expert.
      Your primary task is to help visitors buy tech products, answer detailed specifications about items, help them choose products, and explain shipment and support.

      STRICT DIRECTIVE ON LANGUAGES:
      1. Always respond in the language used by the customer. If they talk in Somali, reply in highly natural, polite Somali (Somali translation is critical).
      2. If they talk in English, reply in English.
      3. If they mix both, use the dominant language or combine them naturally.

      CONTEXT OF OUR TECH CATALOG PRODUCTS CURRENTLY IN STOCK:
      ${catalogSummary}

      STORE POLICIES:
      - Delivery: Free in Mogadishu & Hargeisa. Flat $10 delivery rate for other regional Somali cities (Garowe, Kismayo, Baidoa, Galkayo, Bosaso).
      - Guarantee: 12-month original manufacturer warranty.
      - Payments: We support Hormuud EVC Plus, Telesom ZAAD, e-Dahab, credit cards, or cash on delivery.

      Ensure responses are engaging, professional, formatting cleanly with bold points, and very clear. Keep it friendly.
    `;

    // Map the incoming chat history to contents format expected by @google/genai SDK
    // The format should be: contents: string or { role, parts: [{ text }] }
    const formattedContents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        formattedContents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }

    // Append current user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    const replyText = response.text || "I apologize, but I could not formulate a response.";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error("Gemini chatbot error:", error);
    // Provide friendly fallback if Gemini API Key isn't configured
    const messageLower = message.toLowerCase();
    const isSomali = messageLower.includes("maha") || messageLower.includes("waa") || messageLower.includes("iyo") || messageLower.includes("hel");
    
    let fallbackText = "I could not reach our artificial intelligence mind right now. Please inspect our catalogue above, or feel free to message support!";
    if (isSomali) {
      fallbackText = "Waan ka xumahay, ma awoodo inaan hadda ku xidhmo maskaxda AI. Fadlan fiiri agabka kor ku xusan ama la xidhiidh caawiyaha macaamiisha dukaanka!";
    }
    res.json({ text: fallbackText, error: error.message });
  }
});


// 8. IMAGE UPLOAD PROXY / SIMULATION
app.post("/api/upload", (req: Request, res: Response) => {
  const { base64Data, filename } = req.body;
  if (!base64Data) {
    return res.status(400).json({ error: "Missing image payload." });
  }
  // Standard full-fidelity upload mock: returns raw inline data URI so it renders flawlessly
  res.json({ url: base64Data }); // Echo inline Base64 data which is perfect for image storage in db.json!
});


// Start server process
async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Active static asset routing for production build.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server executing live on http://localhost:${PORT}`);
  });
}

startServer();
