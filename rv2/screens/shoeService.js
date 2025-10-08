//const API_URL = 'http://192.168.1.107:3000/api/shoes'; 
const API_URL = 'https://68cbbe05716562cf5074db71.mockapi.io/test';
export const shoeService = {
  getAllShoes: async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Không thể lấy danh sách giày');
    return await res.json();
  },

  createShoe: async (shoeData) => {
    const preparedData = {
      ...shoeData,
      size: Number(shoeData.size),
      price: Number(shoeData.price),
      quantity: Number(shoeData.quantity),
    };
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(preparedData),
    });
    if (!res.ok) throw new Error('Không thể thêm sản phẩm');
    return await res.json();
  },

  updateShoe: async (id, shoeData) => {
    const preparedData = {
      ...shoeData,
      size: Number(shoeData.size),
      price: Number(shoeData.price),
      quantity: Number(shoeData.quantity),
    };
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(preparedData),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Không thể cập nhật sản phẩm');
    }
    return await res.json();
  },

  deleteShoe: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    return res.ok;
  },
};
