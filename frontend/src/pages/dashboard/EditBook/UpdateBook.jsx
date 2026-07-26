

import React, { useEffect, useState } from 'react'
import InputField from '../addBook/InputField'
import SelectField from '../addBook/SelectField'
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useFetchBookByIdQuery, useUpdateBookMutation } from '../../../redux/features/books/booksApi';
import Loading from '../../../components/Loading';
import Swal from 'sweetalert2';
import axios from 'axios';
import getBaseUrl from '../../../utils/baseURL';
import { getImgUrl } from '../../../utils/getImgUrl';

const UpdateBook = () => {
  const { id } = useParams();
  const { data: response, isLoading, isError, refetch } = useFetchBookByIdQuery(id);
  const book = response?.book;
  const [updateBook] = useUpdateBookMutation();
  const { register, handleSubmit, setValue } = useForm();
  
  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [imageFileName, setImageFileName] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${getBaseUrl()}/api/categories`);
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (book) {
      setValue('title', book.title);
      setValue('description', book.description);
      setValue('category', book?.category);
      setValue('trending', book.trending);
      setValue('price', book.price);
    }
  }, [book, setValue])

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImageFileName(file.name);
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('category', data.category);
      formData.append('trending', data.trending ? 'true' : 'false');
      formData.append('price', Number(data.price));

      if (imageFile) {
        formData.append('coverImage', imageFile);
      }

      await updateBook({ id, body: formData }).unwrap();

      Swal.fire({
        title: "Book Updated",
        text: "Your book is updated successfully!",
        icon: "success",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "OK"
      });
      refetch();
    } catch (error) {
      console.error("Failed to update book:", error);
      alert("Failed to update book.");
    }
  }
  if (isLoading) return <Loading />
  if (isError) return <div>Error fetching book data</div>
  return (
    <div className="max-w-lg mx-auto md:p-6 p-3 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Update Book</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Title"
          name="title"
          placeholder="Enter book title"
          register={register}
        />

        <InputField
          label="Description"
          name="description"
          placeholder="Enter book description"
          type="textarea"
          register={register}
        />

        <SelectField
          label="Category"
          name="category"
          options={[
            { value: '', label: 'Choose A Category' },
            ...categories.map((cat) => ({ value: cat.name, label: cat.name }))
          ]}
          register={register}
        />
        <div className="mb-4">
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              {...register('trending')}
              className="rounded text-blue-600 focus:ring focus:ring-offset-2 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm font-semibold text-gray-700">Trending</span>
          </label>
        </div>

        <InputField
          label="Price"
          name="price"
          type="number"
          placeholder="Price"
          register={register}
        />

        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Book Cover Image</label>
          {book?.coverImage && (
            <div className="mb-2">
              <p className="text-xs text-gray-500 mb-1">Current Image:</p>
              <img 
                src={getImgUrl(book.coverImage)} 
                alt="Current Cover" 
                className="w-32 h-44 object-cover rounded border"
              />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mb-2 w-full border rounded p-1"
          />
          {imageFileName && (
            <p className="text-sm text-green-600">✅ Selected new image: {imageFileName}</p>
          )}
        </div>

        <button type="submit" className="w-full py-2 bg-blue-500 text-white font-bold rounded-md">
          Update Book
        </button>
      </form>
    </div>
  )
}

export default UpdateBook