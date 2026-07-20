const VITE_API_URL = import.meta.env.VITE_API_URL || 'https://writeflow-backend-mznt.onrender.com';

// Ensure no trailing slashes and safely handle /api prefix
const cleanBaseUrl = VITE_API_URL.replace(/\/+$/, '');
const API_BASE = cleanBaseUrl.endsWith('/api') ? cleanBaseUrl : `${cleanBaseUrl}/api`;

async function postRequest(endpoint: string, payload: any) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      let errorMsg = `Request failed with status ${response.status}`;
      try {
        const json = JSON.parse(text);
        if (json.error) {
          errorMsg = json.error;
        } else if (json.message) {
          errorMsg = json.message;
        }
      } catch {
        if (text && text.length < 200) {
          errorMsg = text;
        }
      }
      throw new Error(errorMsg);
    }

    return await response.json();
  } catch (error: any) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Unable to connect to backend. The Render backend service may be spinning up from a cold start. Please retry in 15 seconds.');
    }
    throw error;
  }
}

export async function generateEmail(payload: any) {
  return postRequest('/generate-email', payload);
}

export async function rewrite(payload: any) {
  return postRequest('/rewrite', payload);
}

export async function generateBlog(payload: any) {
  return postRequest('/generate-blog', payload);
}
