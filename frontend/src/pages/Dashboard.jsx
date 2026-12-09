import { useEffect } from "react";
import socket from "../services/socket";

function Dashboard() {

    useEffect(() => {

        socket.connect();

        socket.on("connect", () => {
            console.log("Socket connected successfully!");
            console.log("Socket ID:", socket.id);
        });

        socket.on("connect_error", (error) => {
            console.log("Socket connection error:", error.message);
        });

        socket.on("disconnect", () => {
            console.log("Socket disconnected");
        });

        return () => {
            socket.off("connect");
            socket.off("connect_error");
            socket.off("disconnect");

            socket.disconnect();
        };

    }, []);

    return (
        <div>
            <h1>Student Dashboard</h1>

            <p>Welcome to Student Management System!</p>

            <p>Check the browser console for Socket.IO connection.</p>
        </div>
    );
}

export default Dashboard;