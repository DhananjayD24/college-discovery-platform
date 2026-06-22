import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { compareCollegesSchema } from "@/validations/compare.validation";
import { AnyActionArg } from "react";

export async function GET(req: NextRequest) {
    try {
        const searchParams = req.nextUrl.searchParams;

        const parsed = compareCollegesSchema.safeParse({
            ids: searchParams.get("ids"),
        });

        if (!parsed.success) {
            return NextResponse.json(
                {
                    success: false,
                    errors: parsed.error.flatten(),
                },
                { status: 400 }
            );
        }

        const { ids } = parsed.data;
        const colleges = await prisma.college.findMany({
            where: {
                id: {
                    in: ids,
                },
            },

            include: {
                placements: true,
            },
        });

        const comparison = colleges.map((college: any) => ({
            id: college.id,
            name: college.name,
            location: college.location,
            fees: college.fees,
            rating: college.rating,
            placements: {
                avgPackage:
                    college.placements?.avgPackage ?? null,

                highestPackage:
                    college.placements?.highestPackage ?? null,
            },
        }));

        const highestRated = colleges.reduce(
            (best: any, curr: any) =>
                curr.rating > best.rating ? curr : best
        );

        const lowestFees = colleges.reduce(
            (best: any, curr: any) =>
                curr.fees < best.fees ? curr : best
        );

        const bestPlacement = colleges.reduce(
            (best: any, curr: any) =>
                (curr.placements?.avgPackage ?? 0) >
                    (best.placements?.avgPackage ?? 0)
                    ? curr
                    : best
        );


        return NextResponse.json({
            success: true,
            count: comparison.length,
            data: comparison,
            insights: {
                highestRated: {
                    id: highestRated.id,
                    name: highestRated.name,
                },
                lowestFees: {
                    id: lowestFees.id,
                    name: lowestFees.name,
                },
                bestPlacement: {
                    id: bestPlacement.id,
                    name: bestPlacement.name,
                },
            },
        });
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error",
            },
            { status: 500 }
        );
    }
}