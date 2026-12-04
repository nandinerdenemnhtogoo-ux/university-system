"use client";
import React from "react";

// React.memo: props өөрчлөгдөөгүй бол дахин render хийхгүй
function CourseItem({ course, onSelect, onEdit, onDelete, canEdit, canDelete }) {
  console.log("Render:", course.name); // render-ийн тоог Console-оос ажиглана
  return (
    <li className="row-item">
      <span className="code-badge">{course.code}</span>
      <div className="grow">
        <div className="row-title">{course.name}</div>
        <div className="muted small">{course.credits} кредит</div>
      </div>
      <button className="btn btn-ghost btn-sm" onClick={() => onSelect(course)}>Дэлгэрэнгүй</button>
      {canEdit && <button className="btn btn-soft btn-sm" onClick={() => onEdit(course)}>Засах</button>}
      {canDelete && <button className="btn btn-danger btn-sm" onClick={() => onDelete(course.id)}>Устгах</button>}
    </li>
  );
}
export default React.memo(CourseItem);