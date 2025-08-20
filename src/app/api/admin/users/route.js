

// src/app/api/admin/users/route.js
export async function GET(request) {
    try {
      // Extract query parameters
      const { searchParams } = new URL(request.url);
      const page = searchParams.get('page') || 1;
      const searchTerm = searchParams.get('searchTerm') || '';
  
      // Forward the request to the NestJS backend
      const backendUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/?page=${page}&searchTerm=${searchTerm}`;
      const response = await fetch(backendUrl, {
        headers: {
          'Authorization': request.headers.get('Authorization'),
        },
      });
  
      // Handle the response from the backend
      if (!response.ok) {
        const errorData = await response.json();
        return new Response(JSON.stringify({ error: errorData.error || 'Failed to fetch users' }), {
          status: response.status,
          headers: { 'Content-Type': 'application/json' },
        });
      }
  
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      return new Response(JSON.stringify({ error: 'An error occurred. Please try again.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }



