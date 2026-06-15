 import connectDB from "@/lib/db";
 import Product from "@/models/Product";

export async function GET() {
     await connectDB();
     const products = await Product.find();
     return new Response(JSON.stringify(products), {
         status: 200,
         headers: {
             "Content-Type": "application/json",
         },
     });
 }