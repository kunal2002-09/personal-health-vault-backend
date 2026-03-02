import { NextResponse } from "next/server";

export const ok = <T>(data: T, init?: number) =>
  NextResponse.json({ success: true, data }, { status: init ?? 200 });

export const fail = (message: string, status = 400, code?: string) =>
  NextResponse.json({ success: false, error: { message, code } }, { status });
