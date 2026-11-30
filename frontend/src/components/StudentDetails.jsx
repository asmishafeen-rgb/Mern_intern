import React from 'react'

const StudentDetails = ({name,email,age,course}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          {name?.charAt(0).toUpperCase()}
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{course}</span>
      </div>
      <h3 className="mt-4 font-semibold text-slate-900">{name}</h3>
      <p className="mt-1 truncate text-sm text-slate-500">{email}</p>
      <p className="mt-3 text-sm text-slate-600"><span className="font-medium">Age:</span> {age}</p>
    </div>
  )
}

export default StudentDetails