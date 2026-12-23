import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  try {
    const orders = await prisma.order.findMany({
      where: { userId: session.userId },
      include: {
        items: {
          include: { product: true }
        },
        address: true
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("Get orders error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  try {
    const { addressId, paymentMethod, paymentId, items } = await request.json();

    if (!addressId || !paymentMethod) {
      return NextResponse.json(
        { success: false, message: "Address and payment method are required" },
        { status: 400 }
      );
    }

    // Verify address belongs to user
    const address = await prisma.address.findFirst({
      where: { id: addressId, userId: session.userId }
    });

    if (!address) {
      return NextResponse.json(
        { success: false, message: "Invalid address" },
        { status: 400 }
      );
    }

    // Get cart items if not provided
    let cartItems = items;
    if (!cartItems) {
      cartItems = await prisma.cartItem.findMany({
        where: { userId: session.userId },
        include: { product: true }
      });
    }

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json(
        { success: false, message: "Cart is empty" },
        { status: 400 }
      );
    }

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const savings = cartItems.reduce((sum, item) => sum + (item.product.originalPrice - item.product.price) * item.quantity, 0);
    const delivery = subtotal >= 499 ? 0 : 40;
    const total = subtotal + delivery;

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: session.userId,
        addressId,
        totalAmount: total,
        subtotal,
        savings,
        deliveryCharge: delivery,
        paymentMethod,
        paymentId,
        paymentStatus: paymentMethod === "COD" ? "UNPAID" : "PAID",
        status: "CONFIRMED",
        items: {
          create: cartItems.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
            originalPrice: item.product.originalPrice,
            variant: item.variant
          }))
        }
      },
      include: {
        items: { include: { product: true } },
        address: true
      }
    });

    // Clear cart
    await prisma.cartItem.deleteMany({ where: { userId: session.userId } });

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}