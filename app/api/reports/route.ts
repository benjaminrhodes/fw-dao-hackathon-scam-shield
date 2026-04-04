import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import crypto from "crypto";
import type { ScamReport } from "@/lib/types";

const REPORTS_FILE = "/tmp/scam-reports.json";

function readReports(): ScamReport[] {
  try {
    const raw = fs.readFileSync(REPORTS_FILE, "utf-8");
    return JSON.parse(raw) as ScamReport[];
  } catch {
    return [];
  }
}

function writeReports(reports: ScamReport[]): void {
  fs.writeFileSync(REPORTS_FILE, JSON.stringify(reports, null, 2), "utf-8");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { errors: ["Invalid JSON body"] },
      { status: 400 }
    );
  }

  const errors: string[] = [];

  // --- Required field validation ---
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  if (!description) {
    errors.push("Description is required.");
  } else if (description.length < 20) {
    errors.push("Description must be at least 20 characters.");
  }

  const validScamTypes = [
    "phone",
    "email",
    "text",
    "online",
    "doorToDoor",
    "romance",
    "investment",
    "government",
    "tech_support",
    "identity_theft",
  ];
  const scamType = typeof body.scamType === "string" ? body.scamType : "";
  if (!scamType) {
    errors.push("Scam type is required.");
  } else if (!validScamTypes.includes(scamType)) {
    errors.push(`Invalid scam type: "${scamType}".`);
  }

  const validContactMethods = [
    "phone",
    "email",
    "text",
    "inPerson",
    "socialMedia",
    "other",
  ];
  const contactMethod =
    typeof body.contactMethod === "string" ? body.contactMethod : "";
  if (!contactMethod) {
    errors.push("Contact method is required.");
  } else if (!validContactMethods.includes(contactMethod)) {
    errors.push(`Invalid contact method: "${contactMethod}".`);
  }

  // --- Optional field validation ---
  const zipCode =
    typeof body.zipCode === "string" ? body.zipCode.trim() : undefined;
  if (zipCode && zipCode.length > 0 && !zipCode.startsWith("76")) {
    errors.push(
      'Zip code must start with "76" (Fort Worth area). Leave blank if outside the area.'
    );
  }

  const dateOccurred =
    typeof body.dateOccurred === "string" ? body.dateOccurred.trim() : "";
  if (dateOccurred) {
    const occurredDate = new Date(dateOccurred);
    if (isNaN(occurredDate.getTime())) {
      errors.push("dateOccurred is not a valid date.");
    } else if (occurredDate > new Date()) {
      errors.push("dateOccurred cannot be in the future.");
    }
  }

  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  // --- Build and persist the report ---
  const report: ScamReport = {
    id: crypto.randomUUID(),
    scamType: scamType as ScamReport["scamType"],
    description,
    contactMethod: contactMethod as ScamReport["contactMethod"],
    phoneNumber:
      typeof body.phoneNumber === "string" && body.phoneNumber.trim()
        ? body.phoneNumber.trim()
        : undefined,
    emailAddress:
      typeof body.emailAddress === "string" && body.emailAddress.trim()
        ? body.emailAddress.trim()
        : undefined,
    websiteUrl:
      typeof body.websiteUrl === "string" && body.websiteUrl.trim()
        ? body.websiteUrl.trim()
        : undefined,
    dateOccurred: dateOccurred || new Date().toISOString().split("T")[0],
    zipCode: zipCode && zipCode.length > 0 ? zipCode : undefined,
    moneyLost: body.moneyLost === true,
    amountLost:
      typeof body.amountLost === "number" && body.amountLost > 0
        ? body.amountLost
        : undefined,
    reportedToPolice: body.reportedToPolice === true,
    submittedAt: new Date().toISOString(),
  };

  try {
    const existing = readReports();
    existing.push(report);
    writeReports(existing);
  } catch (err) {
    console.error("Failed to persist report:", err);
    return NextResponse.json(
      { errors: ["Failed to save report. Please try again."] },
      { status: 500 }
    );
  }

  return NextResponse.json(report, { status: 201 });
}
