"use client";
import { useEffect } from "react";
import { io } from "socket.io-client";

export default function CourseLiveUpdates({ courseId }) {
  useEffect(() => {
    if (!courseId) return;
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000");
    socket.emit("joinCourse", String(courseId));
    socket.on("courseUpdated", (data) => {
      console.log("Live update:", data);
    });
    return () => socket.disconnect();
  }, [courseId]);

  return null;
}
