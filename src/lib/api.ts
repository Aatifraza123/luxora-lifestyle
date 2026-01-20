const API_BASE_URL = 'http://localhost:5000/api';

// Generic API request function
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
}

// ============= PRODUCTS API =============

export const productsApi = {
  getAll: () => apiRequest('/products'),
  getById: (id: string) => apiRequest(`/products/${id}`),
  create: (product: any) => apiRequest('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  }),
  update: (id: string, product: any) => apiRequest(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product),
  }),
  delete: (id: string) => apiRequest(`/products/${id}`, {
    method: 'DELETE',
  }),
};

// ============= CATEGORIES API =============

export const categoriesApi = {
  getAll: () => apiRequest('/categories'),
  create: (category: any) => apiRequest('/categories', {
    method: 'POST',
    body: JSON.stringify(category),
  }),
  update: (id: string, category: any) => apiRequest(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(category),
  }),
  delete: (id: string) => apiRequest(`/categories/${id}`, {
    method: 'DELETE',
  }),
};

// ============= BLOG POSTS API =============

export const blogApi = {
  getAll: () => apiRequest('/blog-posts'),
  getById: (id: string) => apiRequest(`/blog-posts/${id}`),
  create: (post: any) => apiRequest('/blog-posts', {
    method: 'POST',
    body: JSON.stringify(post),
  }),
  update: (id: string, post: any) => apiRequest(`/blog-posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(post),
  }),
  delete: (id: string) => apiRequest(`/blog-posts/${id}`, {
    method: 'DELETE',
  }),
};

// ============= ORDERS API =============

export const ordersApi = {
  getAll: () => apiRequest('/orders'),
  create: (order: any) => apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(order),
  }),
};

// ============= HERO SLIDES API =============

export const heroSlidesApi = {
  getAll: () => apiRequest('/hero-slides'),
  getAllForAdmin: () => apiRequest('/hero-slides/all'),
  create: (slide: any) => apiRequest('/hero-slides', {
    method: 'POST',
    body: JSON.stringify(slide),
  }),
  update: (id: string, slide: any) => apiRequest(`/hero-slides/${id}`, {
    method: 'PUT',
    body: JSON.stringify(slide),
  }),
  delete: (id: string) => apiRequest(`/hero-slides/${id}`, {
    method: 'DELETE',
  }),
};

// ============= FILE UPLOAD API =============

export const uploadApi = {
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    
    return await response.json();
  },
  
  uploadMultipleFiles: async (files: File[]) => {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    
    const response = await fetch(`${API_BASE_URL}/upload-multiple`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Multiple upload failed');
    }
    
    return await response.json();
  },
  
  deleteFile: async (publicId: string) => {
    const response = await fetch(`${API_BASE_URL}/upload/${publicId}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Delete failed');
    }
    
    return await response.json();
  },
};

// ============= HEALTH CHECK =============

export const healthApi = {
  check: () => apiRequest('/health'),
};