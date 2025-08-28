import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function Get( req:Request){
    const url = new URL(req.url);
    const q =url.searchParams.get("q")?.trim()?? "";
    if(!q) return NextResponse.json([]);

    const products = await prisma.product.findMany({
        where: {
            OR:[
                {name:{contains:q, mode:"insensitive"}},
                {description:{contains:q, mode:"insensitive"}},
            ],
        },
        take: 8,
        select: {id: true, name: true, price: true, image: true},
    });
    return NextResponse.json(products);
}