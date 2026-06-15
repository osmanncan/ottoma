const API_BASE_URL = 'http://localhost:5000/api';

export const getProducts = async (category = 'hepsi', admin = false) => {
  let url = `${API_BASE_URL}/products?`;
  if (category && category !== 'hepsi') {
    url += `category=${category}&`;
  }
  if (admin) {
    url += `admin=true`;
  }
  
  const response = await fetch(url);
  if (!response.ok) throw new Error('Ürünler yüklenirken bir hata oluştu');
  return response.json();
};

export const getProduct = async (id) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error('Ürün detayı yüklenirken bir hata oluştu');
  return response.json();
};

export const login = async (username, password) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Giriş yapılamadı');
  return data;
};

export const createProduct = async (productData, token) => {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(productData)
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Ürün eklenemedi');
  return data;
};

export const updateProduct = async (id, productData, token) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(productData)
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Ürün güncellenemedi');
  return data;
};

export const deleteProduct = async (id, token) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'DELETE',
    headers: { 
      'Authorization': `Bearer ${token}`
    }
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Ürün silinemedi');
  return data;
};

export const getSettings = async () => {
  const response = await fetch(`${API_BASE_URL}/settings`);
  if (!response.ok) throw new Error('Ayarlar yüklenemedi');
  return response.json();
};

export const updateSettings = async (settingsData, token) => {
  const response = await fetch(`${API_BASE_URL}/settings`, {
    method: 'PUT',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(settingsData)
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Ayarlar güncellenemedi');
  return data;
};

export const uploadImage = async (filename, base64) => {
  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, base64 })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Resim yüklenemedi');
  return data;
};

export const getUploadedImages = async () => {
  const response = await fetch(`${API_BASE_URL}/uploads`);
  if (!response.ok) throw new Error('Yüklenen resimler alınamadı');
  return response.json();
};
