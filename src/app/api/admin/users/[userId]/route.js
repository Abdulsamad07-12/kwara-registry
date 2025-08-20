// src/app/api/admin/users/[userId]/route.js
export async function DELETE(request, { params }) {
    try {
      const { userId } = params; // Extract userId from the URL
  
      // Forward the request to the NestJS backend
      const backendUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/user/${userId}`;
      const response = await fetch(backendUrl, {
        method: 'DELETE',
        headers: {
          'Authorization': request.headers.get('Authorization'),
        },
      });
  
      // Handle the response from the backend
      if (!response.ok) {
        const errorData = await response.json();
        return new Response(JSON.stringify({ error: errorData.error || 'Failed to delete user' }), {
          status: response.status,
          headers: { 'Content-Type': 'application/json' },
        });
      }
  
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (error) {
      console.error('Error deleting user:', error);
      return new Response(JSON.stringify({ error: 'An error occurred. Please try again.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  export async function GET(request, { params }) {
    try {
      // Properly destructure params after awaiting
      const {userId} = params;
  
      // Forward the request to the NestJS backend
      const backendUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/users/${userId}`;
      const response = await fetch(backendUrl, {
        headers: {
          'Authorization': request.headers.get('Authorization'),
        },
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        return new Response(JSON.stringify({ error: errorData.error || 'Failed to fetch user' }), {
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
      console.error('Error fetching user:', error);
      return new Response(JSON.stringify({ error: 'An error occurred. Please try again.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }