import { useForm } from "react-hook-form"
import './App.css'

function App() {
   const {
    register,
    handleSubmit,
    setError,
    formState: { errors,isSubmitting },
  } = useForm()
  const delay = (d) => new Promise((resolve) => {
    setTimeout(resolve, d * 1000)
  })

  const onSubmit = async (data) => {
    await delay(4)
    let r= await fetch("http://localhost:3000/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    let res = await r.json()
    console.log(data,res)
    // if (data.name !== "yash") {
    //   setError("root.myform", {
    //     type: "validate",
    //     message: "Name must be yash",
    //   })
    // }
  }

  return (
    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input {...register("name", { required: "Name is required", minLength: { value: 2, message: "Name must be at least 2 characters" }, maxLength: 8 })} type="text" placeholder="Enter your name" />
          {errors.name && <div className="red">{errors.name.message}</div>}
          {errors.root?.myform && <div className="red">{errors.root.myform.message}</div>}
          <br />
          <input {...register("password")} type="password" placeholder="Enter your password" />
          <input disabled={isSubmitting} type="submit" value="Submit" />
        </form>
      </div>
    </>
  )
}

export default App
