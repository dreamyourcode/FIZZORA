
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { getAdminClient } from "@/lib/admin";

// GET: Fetch orders for admin dashboard
export async function GET(request: NextRequest) {
  try {
    const adminClient = await getAdminClient(request);

    if (!adminClient) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login again." },
        { status: 401 }
      );
    }

    const { data, error } = await adminClient
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("FETCH ORDERS ERROR:", error);

      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        orders: data || [],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET ORDERS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch orders." },
      { status: 500 }
    );
  }
}

// POST: Save customer order
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const customerName = String(body.customerName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const flavour = String(body.flavour ?? "");
    const quantity = Number(body.quantity);

    if (customerName.length < 2 || customerName.length > 60) {
      return NextResponse.json(
        { message: "Please enter a valid name." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { message: "Enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const validFlavours = [
      "Sunset Orange",
      "Berry Blast",
      "Lime Riot",
    ];

    if (!validFlavours.includes(flavour)) {
      return NextResponse.json(
        { message: "Please select a valid flavour." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return NextResponse.json(
        { message: "Quantity must be between 1 and 20." },
        { status: 400 }
      );
    }

    const { error } = await supabase.from("orders").insert({
      customer_name: customerName,
      phone,
      flavour,
      quantity,
      status: "new",
    });

    if (error) {
      console.error("SUPABASE ORDER ERROR:", error);

      return NextResponse.json(
        { success: false, message: "Could not save your order." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your FIZZORA order has been saved!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST ORDER ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 }
    );
  }
}
