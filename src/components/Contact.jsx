import React, { useState } from 'react'

const Contact = () => {

  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    messages: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required!'
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email is not valid"
    }


    if (!formData.messages.trim()) {
      newErrors.messages = 'messages is required!'
    }
    return newErrors;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateForm();
    setErrors(validation);

    if (Object.keys(validation).length === 0) {
      setSuccess('Your messages has been sent successfully')

      setFormData({ name: '', email: '', messages: '' });
      setErrors({});
    }
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', messages: '' });
    setErrors({});
    setSuccess('');
  }
  return (
    <div>
      <form onSubmit={handleSubmit} onReset={handleReset}>
        <div className='h-screen w-full bg-[#e2dedb] relative'>
          <div className='flex flex-col justify-between gap-5 bg-black text-white absolute inset-0 m-auto w-1/2 h-1/2 lg:w-1/4 lg:h-1/2 rounded-2xl px-5 py-7 hover:shadow-4xl'>
            {success && (<p className='bg-green-500 text-xl rounded-xl px-2'>{success}</p>)}
            <input type="text" name="name" id="name" placeholder='Your Name'
              value={formData.name}
              onChange={handleChange}
              className='border rounded-sm text-xl outline-none px-1 py-2' />
            {errors.name && (<p className='text-red-600'>{errors.name}</p>)}
            <input type="email" name="email" id="email" placeholder='Email'
              value={formData.email}
              onChange={handleChange}
              className='border rounded-sm text-xl outline-none px-1 py-2' />
            {errors.email && (<p className='text-red-600'>{errors.email}</p>)}
            <textarea name="messages" id="" cols={60} rows={4} placeholder='Messages'
              value={formData.messages}
              onChange={handleChange}
              className='border rounded p-1 text-xl'
            ></textarea>
            {errors.messages && (<p className='text-red-600'>{errors.messages}</p>)}
            <div className=" flex mt-5">
              <input type="submit" value="Submit"
                className='border px-4 mr-5 text-xl bg-black rounded py-1 cursor-pointer hover:bg-gray-600'
              />
              <input type="reset" value="Clear"
                className='border px-4 mr-5 text-xl bg-black rounded py-1 cursor-pointer hover:bg-gray-600'
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Contact



