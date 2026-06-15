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

export async function POST(req) {


    // Approch 2 Ai (slower but more accurate)

    // await connectDB();
    // const { query } = await req.json();

    // const embedding = await generateVectors(query);

    // const products = await Product.find();

    // // Calculate cosine similarity between query embedding and product embeddings
    // const similarities = products.map(product => {
    //     const dotProduct = embedding.reduce((sum, value, index) => sum + value * product.embedding[index], 0);
    //     const magnitudeA = Math.sqrt(embedding.reduce((sum, value) => sum + value * value, 0));
    //     const magnitudeB = Math.sqrt(product.embedding.reduce((sum, value) => sum + value * value, 0));
    //     return { product, similarity: dotProduct / (magnitudeA * magnitudeB) };
    // });

    // products.sort((a, b) => b.similarity - a.similarity);
    // const topProducts = similarities.slice(0, 5).map(item => item.product);
    // return Response.json({ query, topProducts });








    //Approch 3 using Mongodb vector search (fast and accurate)
    await connectDB();
    const products = await Product.find();
    const result = await products.aggregate([
        {
            $search: {
                index: "vectorindex",
                path: "embeddingIndex",
                queryvector: queryembedding,
                numCandidates: 5,
                limit: 5,
            }
        }
        , {
            project: {
                tittle: 1,
                description: 1,
                price: 1,
                category: 1,
                image: 1,
                score: { $meta: "searchScore" },
            }
        }
    ]);

    return Response.json({ query, result });









    // Approch 1 Groq (with Key words )

    //  try {
    //     const { query } = await req.json();

    //     // 1. Call Groq API
    //     const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    //         method: "POST",
    //         headers: {
    //             "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    //             "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({
    //             model: "llama-3.1-8b-instant",
    //             messages: [
    //                 {
    //                     role: "user",
    //                     content: "Convert this query into a short keyword: " + query,
    //                 },
    //             ],
    //         }),
    //     });

    //     const data = await response.json();

    //     // 2. Handle API error
    //     if (data.error) {
    //         throw new Error(data.error.message);
    //     }

    //     // 3. Safe access
    //     const shortkeyword = data?.choices?.[0]?.message?.content;

    //     if (!shortkeyword) {
    //         throw new Error("No keyword returned from AI");
    //     }

    //     // 4. Connect DB
    //     await connectDB();

    //     // 5. Search products (FIXED field name typo)
    //     const products = await Product.find({
    //         $or: [
    //             { title: { $regex: shortkeyword, $options: "i" } },
    //             { description: { $regex: shortkeyword, $options: "i" } },
    //             { category: { $regex: shortkeyword, $options: "i" } },
    //         ],
    //     });

    //     // 6. Return response
    //     return Response.json({ shortkeyword, products });

    // } catch (error) {
    //     console.error(error);
    // 
    //     return Response.json(
    //         { error: error.message },
    //         { status: 500 }
    //     );
    // }


}