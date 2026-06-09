import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  // Wait 2 seconds for the drama!
  await new Promise(resolve => setTimeout(resolve, 2000));

  // The secret result!
  const characterMatch = "You are 98% like Tanjiro Kamado! You are kind, hardworking, and always protect your friends. You should watch: Demon Slayer and My Hero Academia.";

  return NextResponse.json({ result: characterMatch });
}