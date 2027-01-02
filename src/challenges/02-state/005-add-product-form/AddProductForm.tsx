import React, { useState } from "react";
import type {
  AddProductFormProps,
  ProductForm,
  ProductFormErrorsProps,
} from "../../types";

function AddProductForm() {
  const [formData, setFormData] = useState<AddProductFormProps>({
    title: "",
    price: "",
    category: "",
  });
  const [errors, setErrors] = useState<ProductFormErrorsProps>({
    title: "",
    price: "",
    category: "",
  });
  const [products, setProducts] = useState<ProductForm[]>([]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: ProductFormErrorsProps = {
      title: "",
      price: "",
      category: "",
    };

    if (formData.title.trim().length < 3) {
      newErrors.title = "Title needs at least 3 characters.";
    }

    if (Number(formData.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (formData.category.length === 0) {
      newErrors.category = "Category is required";
    }

    if (newErrors.title || newErrors.price || newErrors.category) {
      setErrors(newErrors);
      return;
    }

    const newProduct: ProductForm = {
      id: crypto.randomUUID(),
      title: formData.title.trim(),
      price: Number(formData.price),
      category: formData.category,
    };
    setProducts((prev) => [...prev, newProduct]);

    setFormData({ title: "", price: "", category: "" });
    setErrors({ title: "", price: "", category: "" });
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="product-title">Product Title : </label>
          <input
            type="text"
            id="product-title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </div>
        {errors.title && <span style={{ color: "red" }}>{errors.title}</span>}
        <br />
        <div>
          <label htmlFor="product-price">Product Price : </label>
          <input
            type="number"
            id="product-price"
            name="price"
            value={formData.price}
            onChange={handleChange}
          />
        </div>
        {errors.price && <span style={{ color: "red" }}>{errors.price}</span>}
        <br />
        <div>
          <label htmlFor="product-category">Product Category : </label>
          <select
            id="product-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            <option value="electronics">Electronics</option>
            <option value="furniture">Furniture</option>
            <option value="clothing">Clothing</option>
          </select>
        </div>
        {errors.category && (
          <span style={{ color: "red" }}>{errors.category}</span>
        )}
        <br />
        <br />
        <button type="submit">Add Product</button>
      </form>

      {products.map((product) => (
        <div key={product.id}>
          <p>Title : {product.title}</p>
          <p>Price : {product.price} DA</p>
          <p>category : {product.category}</p>
          <span>---------------------------</span>
        </div>
      ))}
    </div>
  );
}

export default AddProductForm;
