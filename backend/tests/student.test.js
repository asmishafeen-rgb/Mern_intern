// import "dotenv/config";
// import mongoose from "mongoose";
// import request from "supertest";
// import app from "../app.js";
// import connectDB from "../config/db.js";

// beforeAll(async() => {
//     await connectDB();
// });

// afterAll(async () => {
//     await mongoose.disconnect();
// });


// describe("Student API Testing", () => {

//     test("GET /api/student should return success", async () => {

//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Hello, Students!");

//     });
//     test("GET /api/students should return 401", async () => {

//         const response = await request(app).get("/api/students");

//         expect(response.status).toBe(401);
        
//     });

// });

// const agent = request.agent(app);

// let studentId;

// const testStudent = {
//     name: "test Student",
//     email: "test@gmail.com",
//     department: "Computer Science",
//     age: 22,
//     password: "test123",
//     imageUrl:"imageUrl",
//     imagePublicId: "imagePublicId"
// };


// beforeAll(async () => {
//     await connectDB();

//     const login = await agent
//     .post("/api/students/login")
//     .set("content-Type","application/json; charset=utf-8")
//     .send({
//         email: process.env.TEST_EMAIL,
//         password: process.env.TEST_PASSWORD
//     });

//     console.log("Login status:",login.status);
//     console.log("Login response:",login.body);
    
//     expect(login.status).toBe(200);
// },30000);

// afterAll(async () => {
//     await mongoose.disconnect();
// },10000);


// describe("Student CRUD Testing", () => {
//     test("POST - Add student",async () => {
//         const response = await agent
//         .post("/api/students")
//         .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully");

//         studentId = response.body.student._id;
//     })
// });


import request from "supertest";
import app from "../app.js";
import{
    connectTestDB,
    clearTestDB,
    closeTestDB
} from"./setup.js";
beforeAll(async()=>{await connectTestDB();});
beforeEach(async()=>{await clearTestDB();});
afterAll(async()=>{await closeTestDB();});
describe("Student API Testing",()=>{
    //testcase 1
    test("GET students",async()=>{
        const response=await request(app).
        get("/api/students");
    expect(response.statusCode).toBe(200);
    });

    //testcase 2
    test("POST student",async()=>{
        const newStudent={
            name:"asmi",
            email:"asmi@gmail.com",
            department :"cse",
            age:20,
            password:"asmi123",
            imageUrl:"imageUrl",
            imagePublicId:"imagePublicId"
        };
        const response= await request(app).post("/api/students").send(newStudent);        

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")

    })

    // testcse - 3 
    test("put student",async()=>{
        const newStudent={
            name:"asmi",
            email:"asmi@gmail.com",
            department :"cse",
            age:20,
            password:"asmi123",
            imageUrl:"imageUrl",
            imagePublicId:"imagePublicId"
        };
        const response= await request(app).post("/api/students").send(newStudent);        
         
        let studentId=response.body.student._id;
        const updatedStudent ={
            name:"asmi",
            email:"asmi@gmail.com",
            department :"cse",
            age:21,
            password:"asmi123",
            imageUrl:"imageUrl",
            imagePublicId:"imagePublicId"
        };
        
        //update swtudent
        const respons=await request (app).put(`/api/students/${studentId}`)
        .send(updatedStudent);

        expect(respons.statusCode).toBe(200);
    })

    // test case 4
    test("delete student",async()=>{
        const newStudent={
            name:"asmi",
            email:"asmi@gmail.com",
            department :"cse",
            age:20,
            password:"asmi123",
            imageUrl:"imageUrl",
            imagePublicId:"imagePublicId"
        };
        const response= await request(app).post("/api/students").send(newStudent);        
         
        let studentId=response.body.student._id;
        const updatedStudent ={
            name:"asmi",
            email:"asmi@gmail.com",
            department :"cse",
            age:21,
            password:"asmi123",
            imageUrl:"imageUrl",
            imagePublicId:"imagePublicId"
        };
        
        //update swtudent
        const respons=await request (app).put(`/api/students/${studentId}`)
        .send(updatedStudent);

        expect(respons.statusCode).toBe(200);
    })
});