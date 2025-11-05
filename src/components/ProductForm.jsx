import React from "react";

export default function ProductForm({ form, onChange, onSubmit, onReset, errors }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
        Add Product
      </h3>

      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Product Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Enter product name"
            className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm"
          />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <input
            name="category"
            value={form.category}
            onChange={onChange}
            placeholder="e.g. Electronics"
            className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Image URL</label>
          <input
            name="image"
            value={form.image}
            onChange={onChange}
            placeholder="Paste image URL or leave blank for placeholder"
            className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm"
          />
        </div>

        {/* Price & Quantity */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Price ($)</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={onChange}
              placeholder="0.00"
              className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm"
            />
            {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Quantity</label>
            <input
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={onChange}
              placeholder="1"
              className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Rating</label>
          <input
            name="rating"
            type="number"
            step="0.1"
            value={form.rating}
            onChange={onChange}
            placeholder="e.g. 4.5"
            className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Enter a short description"
            rows="3"
            className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm resize-none"
          />
        </div>

        {/* Specifications */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Specification</label>
          <textarea
            name="specs"
            value={form.specs}
            onChange={onChange}
            placeholder="Enter product specifications"
            rows="3"
            className="mt-1 w-full rounded-md border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-100 px-3 py-2 text-sm resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add Product
          </button>
          <button
            type="button"
            onClick={onReset}
            className="flex-1 border border-gray-300 text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
