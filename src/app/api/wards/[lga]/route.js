import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const { lga } = params;

  try {
    const response = await fetch(`https://kwacem-bxkuju0m.b4a.run/users/wards/${lga}`);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch Wards' },
      { status: 500 }
    );
  }
}