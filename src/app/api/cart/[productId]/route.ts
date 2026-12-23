import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/auth";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  try {
    const { productId } = await params;
    const { quantity } = await request.json();

    if (quantity === undefined || quantity < 0) {
      return NextResponse.json(
        { success: false, message: "Valid quantity is required" },
        { status: 400 }
      );
    }

    if (quantity === 0) {
      await prisma.cartItem.delete({
        where: {
          userId_productId: {
            userId: session.userId,
            productId
          }
        }
      });
      return NextResponse.json({ success: true, message: "Removed from cart" });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    if (!product.inStock) {
      return NextResponse.json(
        { success: false, message: "Product is out of stock" },
        { status: 400 }
      );
    }

    const cartItem = await prisma.cartItem.update({
      where: {
        userId_productId: {
          userId: session.userId,
          productId
        }
      },
      data: { quantity }
    });

    return NextResponse.json({ success: true, cartItem });
  } catch (error) {
    console.error("Update cart error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}