import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import ProductForm from "./ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  // lấy danh sách sản phẩm
  const fetchProducts = async () => {
    const { data, error } = await supabase.from("product1").select("*").order("id");
    if (error) console.error(error);
    else setProducts(data);
  };

  // xóa sản phẩm
  const deleteProduct = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này không?")) {
      const { error } = await supabase.from("product1").delete().eq("id", id);
      if (!error) fetchProducts();
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📦 Quản lý sản phẩm</h2>
      <ProductForm
        onSuccess={() => {
          fetchProducts();
          setEditingProduct(null);
        }}
        editingProduct={editingProduct}
      />
      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: 20 }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Giá</th>
            <th>Danh mục</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>
              <td>
                <button onClick={() => setEditingProduct(p)}>✏️ Sửa</button>{" "}
                <button onClick={() => deleteProduct(p.id)}>🗑️ Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
