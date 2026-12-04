"use client";
import CourseItem from "./CourseItem";

export default function CourseList({ courses, ...handlers }) {
  if (courses.length === 0) return <div className="empty">Хичээл олдсонгүй</div>;
  return (
    <ul className="list">
      {courses.map((c) => <CourseItem key={c.id} course={c} {...handlers} />)}
    </ul>
  );
}