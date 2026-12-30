import { useState } from 'react'
import { useForm } from "react-hook-form"
import './App.css'

function App() {
   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  
  const onSubmit = (data) => {
    console.log(data)
  }
      

  return (
    <>
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input {...register("name"),{required: true, minLength: 2, maxLength: 8}} type="text" placeholder="Enter your name" />
          {errors.name && <div>there is some in username</div>}
          <br/>
          <input {...register("password")} type="password" placeholder="Enter your password" />
          <input type="submit" value="Submit" />

        </form>
      </div>
    </>
  )
}

export default App
