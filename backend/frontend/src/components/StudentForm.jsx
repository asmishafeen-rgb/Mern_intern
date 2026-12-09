import {useForm}from "react-hook-form"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import studentSchema from "@/lib/studentSchema"
import { Button } from "@/components/ui/button"

const StudentForm = ({addOn}) => {
    const{
    register,
    reset,
    handleSubmit,
    formState: {errors},
    } = useForm({resolver: zodResolver(studentSchema)
})

  const submit=(data) => {
       addOn(data);
       reset();
    }
  return (
    <div className="rounded-2xl border  border-black-600 bg-yellow-100 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">Add a student</h2>
        <p className="mt-1 text-sm text-slate-500">Enter the student details below.</p>
      </div>
      <form onSubmit={handleSubmit(submit)} className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="name">Name</label>
          <input id="name" className="h-10 w-full rounded-lg border border-yellow-700 px-3 text-sm outline-none transition focus:border-yellow-500 focus:ring-1 focus:ring-black-100" {...register("name")} placeholder="Enter student name"/>
          {errors.name && <p className="mt-3 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
          <input id="email" type="email" className="h-10 w-full rounded-lg border border-yellow-700 px-3 text-sm outline-none transition focus:border-yellow-500 focus:ring-1 focus:ring-black-100" {...register("email")} placeholder="student@example.com"/>
          {errors.email && <p className="mt-3 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="age">Age</label>
          <input id="age" type="number" className="h-10 w-full rounded-lg border border-yellow-300 px-3 text-sm outline-none transition focus:border-yellow-500 focus:ring-1 focus:ring-black-100" {...register("age")} placeholder="Enter age"/>
          {errors.age && <p className="mt-3 text-xs text-red-600">{errors.age.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="course">Course</label>
          <select id="course" className="h-10 w-full rounded-lg border border-yellow-300 bg-white px-3 text-sm outline-none transition focus:border-yellow-500 focus:ring-1 focus:ring-black-100" {...register("course")} defaultValue="">
            <option value="" disabled>Select a course</option>
            <option value="MERN">MERN</option>
            <option value="C++">C++</option>
            <option value="PYTHON">PYTHON</option>
            <option value="JAVA">JAVA</option>
          </select>
          {errors.course && <p className="mt-1 text-xs text-red-600">{errors.course.message}</p>}
        </div>
        <div className="flex gap-3 sm:col-span-2">
          <Button type="submit" size="lg">Add Student</Button>
          <Button type="button" variant="outline" size="lg" onClick={() => reset()}>Clear</Button>
        </div>
      </form>
    </div>
  )
}

export default StudentForm