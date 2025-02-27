import React, { useState } from 'react';
import axios from 'axios';

const inputStyles = `focus border border-gray-100 px-4 py-2`;

function Form() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('https://your-project-name.vercel.app/api/contact', formData); // Update to your Vercel backend URL
      alert('Message sent successfully!');
    } catch (error) {
      alert('Failed to send message');
    }
  };

  return (
    <form className="bg-gray-50 px-5 py-8" onSubmit={handleSubmit}>
      <h4 className="relative mb-4 mt-6 pb-2 text-2xl font-bold capitalize before:absolute before:bottom-0 before:h-1 before:w-16 before:bg-red">
        Leave Us Your Info
      </h4>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full Name*"
          name="name"
          className={inputStyles}
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          placeholder="E-mail Address*"
          name="email"
          className={inputStyles}
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          placeholder="Message"
          name="message"
          className={`${inputStyles} h-32 max-h-44`}
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button className="self-center bg-red px-8 py-4 font-semibold uppercase text-white" type="submit">
          Submit now
        </button>
      </div>
    </form>
  );
}

export default Form;
