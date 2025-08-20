import { NextResponse } from 'next/server';

export async function POST(request) {
  const data = await request.json();

  // Validate data (add your validation logic here)
  if (!data.name || !data.phone || !data.bvn || !data.nin) {
    return NextResponse.json(
      { message: 'Missing required fields' },
      { status: 400 }
    );
  }
  

  // Simulate backend processing
  try {
    // Replace this with your actual API call to NestJS backend
    const response = await fetch('https://kwacem-bxkuju0m.b4a.run/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to register user');
    }

    return NextResponse.json(
      { message: 'Registration successful' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}