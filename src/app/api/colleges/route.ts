import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;

    const search = searchParams.get("search") || "";

    const location = searchParams.get("location") || "";

    const minFees = Number(searchParams.get("minFees")) || 0;

    const maxFees =
        Number(searchParams.get("maxFees")) || 100000000;

    const minRating =
        Number(searchParams.get("minRating")) || 0;

    const skip = (page - 1) * limit;

    const where = {
        AND: [
            {
                OR: [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive" as const,
                        },
                    },
                    {
                        location: {
                            contains: search,
                            mode: "insensitive" as const,
                        },
                    },
                ],
            },

            location
                ? {
                    location: {
                        contains: location,
                        mode: "insensitive" as const,
                    },
                }
                : {},

            {
                fees: {
                    gte: minFees,
                    lte: maxFees,
                },
            },

            {
                rating: {
                    gte: minRating,
                },
            },
        ],
    };

    const total = await prisma.college.count({
        where,
    });

    const colleges = await prisma.college.findMany({
        where,

        skip,

        take: limit,

        orderBy: {
            rating: "desc",
        },

        select: {
            id: true,
            name: true,
            location: true,
            fees: true,
            rating: true,
        },
    });

    return NextResponse.json({
        success: true,

        data: colleges,

        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    });
}