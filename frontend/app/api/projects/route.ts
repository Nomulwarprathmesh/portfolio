import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

// Portfolio projects don't need real-time updates.
// Cache the GET response and regenerate periodically.
export const revalidate = 60;

type ProjectInput = {

  title?: unknown;
  desc?: unknown;
  image?: unknown;
  link?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ProjectInput;

    if (
      !isNonEmptyString(body.title) ||
      !isNonEmptyString(body.desc) ||
      !isNonEmptyString(body.image) ||
      !isNonEmptyString(body.link)
    ) {
      return NextResponse.json(
        { error: "title, desc, image, and link are required" },
        { status: 400 },
      );
    }

    const project = await prisma.project.create({
      data: {
        title: body.title.trim(),
        desc: body.desc.trim(),
        image: body.image.trim(),
        link: body.link.trim(),
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    console.error("Failed to create project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 },
    );
  }
}
