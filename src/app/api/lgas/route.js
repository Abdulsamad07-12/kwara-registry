import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://kwacem-bxkuju0m.b4a.run/users/lgas');
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch LGAs' },
      { status: 500 }
    );
  }
}