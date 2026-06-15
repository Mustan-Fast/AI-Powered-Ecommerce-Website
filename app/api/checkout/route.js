import connectDB from "@/lib/db";
import Order from "@/models/checkout";

export async function POST(request) {
  try {
    await connectDB();
    const data = await request.json();

    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode', 'items'];
    for (const field of requiredFields) {
      if (!data[field]) {
        return new Response(
          JSON.stringify({ error: `Missing required field: ${field}` }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    // Validate items array
    if (!Array.isArray(data.items) || data.items.length === 0) {
      return new Response(
        JSON.stringify({ error: "Order must contain at least one item" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Calculate total server-side (don't trust client)
    const calculatedTotal = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    data.total = calculatedTotal;
    data.subtotal = calculatedTotal;
    data.orderStatus = 'pending';
    data.paymentStatus = 'pending';

    // Create new order
    const newOrder = new Order(data);
    await newOrder.save();

    return new Response(JSON.stringify({ 
      success: true, 
      orderId: newOrder._id,
      orderNumber: newOrder.orderNumber,
      total: newOrder.total,
      message: "Order created successfully"
    }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating order:", error);
    return new Response(
      JSON.stringify({ error: "Failed to create order. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}