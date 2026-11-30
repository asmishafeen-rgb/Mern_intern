import Student from "../model/student.js";

export const getStudents=async(req,res)=>{
    const students=await Student.find();
    res.json(students);
}
//add students
export const addStudent=async(req,res)=>{
    const student=await Student.insertOne(req.body);
   res.status(200).json({
       message:"Student added successfully",
   });
}
//get students
export const getStudent=async(req,res)=>{
    const student=await Student.findOne({_id:req.params.id});
    if(!student){
        return res.status(404).json({
            message:"Student not found"})
    }
    res.status(200).json(student);
}
//update student 
export const updateStudent=async(req,res)=>{
    const student=await Student.findOneAndUpdate({_id:req.params.id},req.body)
    if(!student){
        return res.status(404).json({
            message:"Student not found"})
    }
    res.status(200).json(student);
}
//delete students 
export const deleteStudent=async(req,res)=>{
    const student=await Student.finfByIdAndDelete(
        req.params.id
    )
    if(!student){
       return res.status(404).json({
        "message":"Student not found"
       })
    }
    res.status(200).json({
        "message":"deleted succesfully"
    })
} 