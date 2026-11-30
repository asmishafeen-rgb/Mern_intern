import StudentForm from "@/components/StudentForm"
import StudentDetails from "@/components/StudentDetails"
import {useState,useEffect} from "react"

function Dashboard(){

    const[students,setStudents]=useState([]);

    useEffect(()=>{
        document.title =  "Students count"+students.length
    },[students])

    const addStudents=(student)=>{
        setStudents([...students,student])
    }

    return (
        <main className="min-h-[calc(100vh-64px)] flex-1 bg-blue-50 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-blue-600">Overview</p>
                <h1 className="mt-1 text-2xl font-bold text-slate-900">Student Dashboard</h1>
              </div>
              <div className="rounded-xl border border-slate-200 bg-pink-100 px-4 py-2 text-sm shadow-sm">
                <span className="text-slate-500">Students:</span>
                <span className="ml-2 font-bold text-slate-900">{students.length}</span>
              </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
              <StudentForm addOn={addStudents}/>
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-semibold text-slate-900">Student List</h2>
                  <span className="text-sm text-slate-500">{students.length} total</span>
                </div>
                {students.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-pink-100 p-10 text-center">
                    <p className="font-medium text-slate-700">No students added yet</p>
                    <p className="mt-1 text-sm text-slate-500">Use the form to add your first student.</p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {students.map((student, index) => (
                      <StudentDetails key={index} {...student}/>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </main>
        
    )
}

export default Dashboard