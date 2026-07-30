import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import FormField from '../components/FormField';
import { getErrorMessage } from '../utils/errorMessage';

const defaultValues = {
  name: '',
  description: '',
  category: '',
  brand: '',
  price: '',
  stock: '',
  imageUrl: '',
};

const ProductForm = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = mode === 'edit';
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues });

  useEffect(() => {
    if (!isEditMode) return;

    const loadProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        reset({
          name: data.product.name,
          description: data.product.description,
          category: data.product.category,
          brand: data.product.brand,
          price: data.product.price,
          stock: data.product.stock,
          imageUrl: data.product.imageUrl,
        });
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    };

    loadProduct();
  }, [id, isEditMode, reset]);

  const onSubmit = async (values) => {
    try {
      const payload = {
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
      };
      if (isEditMode) {
        await api.put(`/products/${id}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product created');
      }
      navigate('/admin/products');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isEditMode && !id) return <LoadingSpinner label="Loading product" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading">{isEditMode ? 'Edit Product' : 'Add Product'}</h1>
        <p className="muted-text mt-1">Maintain catalog data with validated product fields.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="glass-panel space-y-5 rounded-[2rem] p-6">
        <FormField label="Product Name" error={errors.name?.message}>
          <input className="input-field" {...register('name', { required: 'Name is required' })} />
        </FormField>
        <FormField label="Description" error={errors.description?.message}>
          <textarea rows="4" className="input-field" {...register('description', { required: 'Description is required' })} />
        </FormField>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Category" error={errors.category?.message}>
            <input className="input-field" {...register('category', { required: 'Category is required' })} />
          </FormField>
          <FormField label="Brand" error={errors.brand?.message}>
            <input className="input-field" {...register('brand', { required: 'Brand is required' })} />
          </FormField>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Price" error={errors.price?.message}>
            <input type="number" step="0.01" className="input-field" {...register('price', { required: 'Price is required', min: { value: 0, message: 'Price must be positive' } })} />
          </FormField>
          <FormField label="Stock" error={errors.stock?.message}>
            <input type="number" className="input-field" {...register('stock', { required: 'Stock is required', min: { value: 0, message: 'Stock must be positive' } })} />
          </FormField>
        </div>
        <FormField label="Image URL" error={errors.imageUrl?.message}>
          <input className="input-field" {...register('imageUrl', { required: 'Image URL is required' })} />
        </FormField>
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? 'Saving...' : isEditMode ? 'Update Product' : 'Create Product'}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
