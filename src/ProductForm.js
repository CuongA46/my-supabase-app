import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

const ProductForm = ({ onSuccess, editingProduct }) => {
  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    if (editingProduct) setProduct(editingProduct);
    else setProduct({ title: "", price: "", category: "" });
  }, [editingProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product.title || !product.price || !product.category) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (product.id) {
      // cập nhật
      await supabase.from("product1").update(product).eq("id", product.id);
      alert("Cập nhật thành công!");
    } else {
      // thêm mới
      await supabase.from("product1").insert([product]);
      alert("Thêm sản phẩm mới thành công!");
    }

    setProduct({ title: "", price: "", category: "" });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{product.id ? "✏️ Sửa sản phẩm" : "➕ Thêm sản phẩm"}</h3>
      <input
        type="text"
        placeholder="Tên sản phẩm"
        value={product.title}
        onChange={(e) => setProduct({ ...product, title: e.target.value })}
      />
      <input
        type="number"
        placeholder="Giá"
        value={product.price}
        onChange={(e) => setProduct({ ...product, price: e.target.value })}
      />
      <input
        type="text"
        placeholder="Danh mục"
        value={product.category}
        onChange={(e) => setProduct({ ...product, category: e.target.value })}
      />
      <button type="submit" style={{ marginLeft: 10 }}>
        {product.id ? "Cập nhật" : "Thêm mới"}
      </button>
    </form>
  );
};

export default ProductForm;
