
import { NextRequest, NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verify admin session
    const adminClient = await getAdminClient(request);

    if (!adminClient) {
      return NextResponse.json(
        { message: "Unauthorized. Admin access required." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const status = body.status;

    // Validate status
    const validStatuses = ["new", "packed", "shipped"];

    if (
      typeof status !== "string" ||
      !validStatuses.includes(status)
    ) {
      return NextResponse.json(
        { message: "Invalid order status." },
        { status: 400 }
      );
    }

    // Update order in Supabase
    const { data, error } = await adminClient
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("SUPABASE UPDATE ERROR:", error);

      return NextResponse.json(
        { message: "Could not update order status." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { message: "Order not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Order status updated successfully.",
      order: data,
    });

  } catch (error) {
    console.error("PATCH API ERROR:", error);

    return NextResponse.json(
      { message: "Unable to update order." },
      { status: 500 }
    );
  }
}
