function AddProductForm() {
  return (
    <form action="add-product">
      <label htmlFor="product-name">Product Name</label>
      <input type="text" id="product-name" />
    </form>
  );
}

export default AddProductForm;
