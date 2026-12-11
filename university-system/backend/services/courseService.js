async function registerStudent(courseRepository, courseId, studentId) {
  if (!courseId || !studentId) {
    throw new Error("Хичээл болон оюутны ID шаардлагатай");
  }
  const course = await courseRepository.findById(courseId);
  if (!course) {
    throw new Error("Хичээл олдсонгүй");
  }
  if (course.status !== "open") {
    throw new Error("Бүртгэл хаагдсан байна");
  }
  const enrolled = Array.isArray(course.enrolledStudents) ? course.enrolledStudents : [];
  if (enrolled.includes(studentId)) {
    throw new Error("Оюутан аль хэдийн бүртгэлтэй байна");
  }
  await courseRepository.addStudent(courseId, studentId);
  return { success: true, courseId, studentId };
}

module.exports = { registerStudent };
