"use server";

import type { MacvgReport } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function submitReport(report: MacvgReport) {
  try {
    await prisma.macvgReport.create({
      data: { ...report, id: undefined },
    });
  } catch (err) {
    console.error("Error: " + err);
  }
}
