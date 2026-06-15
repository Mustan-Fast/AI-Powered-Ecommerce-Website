import connectDB from "@/lib/db";
import Product from "@/models/Product";
import OpenAI from "openai";


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateVectors(text) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  return response.data[0].embedding;
}

export async function GET() {
    await connectDB();
    const products = await Product.find();
    await Product.deleteMany();

    const sampleProducts =[
        {
            tittle: "Apple MacBook Air M3 Laptop",
            description: "Powerful Apple MacBook Air M3 with 16GB RAM, 512GB SSD, Retina Display, lightweight design, fast performance for programming, office work, students, and professionals.",
            price: 1299.99,
            category: "Electronics",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Samsung Galaxy S25 Ultra Smartphone",
            description: "Premium Android smartphone with advanced camera, AMOLED display, long battery life, fast charging, gaming performance, and AI-powered features.",
            price: 1199.99,
            category: "Electronics",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Sony WH-1000XM5 Wireless Headphones",
            description: "Noise cancelling Bluetooth headphones with crystal clear audio, deep bass, comfortable ear cushions, and long battery life for travel and work.",
            price: 349.99,
            category: "Electronics",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Nike Air Zoom Running Shoes",
            description: "Lightweight running shoes with breathable mesh, comfortable cushioning, sports training support, jogging performance, and everyday fitness use.",
            price: 149.99,
            category: "Sports",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Adidas Sports Hoodie",
            description: "Premium cotton sports hoodie for gym workouts, casual wear, outdoor activities, fitness training, and winter comfort.",
            price: 79.99,
            category: "Fashion",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Dell XPS 15 Developer Laptop",
            description: "High performance laptop for software development, React, Next.js, MERN stack, programming, AI projects, and professional workloads.",
            price: 1599.99,
            category: "Electronics",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Mechanical RGB Gaming Keyboard",
            description: "Mechanical gaming keyboard with RGB lighting, fast switches, anti-ghosting keys, gaming performance, coding productivity, and ergonomic design.",
            price: 119.99,
            category: "Gaming",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        },
        {
            tittle: "Ergonomic Office Chair",
            description: "Adjustable office chair with lumbar support, comfortable seating, work from home setup, gaming room, and productivity enhancement.",
            price: 249.99,
            category: "Office",
            image: `https://picsum.photos/500/300?random=${Math.random()}`,
        }

    ];

    const productsWithVectors = await Promise.all(sampleProducts.map(async (product) => {
        const embedding = await generateVectors(`${product.description} ${product.tittle} ${product.category}`);
        return { ...product,embedding};
    }));

    await Product.insertMany(productsWithVectors);
    return new Response(JSON.stringify(productsWithVectors), {
        status: 200,
        headers: {
            "Content-Type": "application/json",
        },
    });
}