const { registerStudent } = require("./courseService");

describe("registerStudent", () => {
  test("Нээлттэй хичээлд оюутан бүртгэх", async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue({
        id: "course01",
        status: "open",
        enrolledStudents: [],
      }),
      addStudent: jest.fn().mockResolvedValue(true),
    };

    const result = await registerStudent(mockRepository, "course01", "student01");
    expect(result.success).toBe(true);
    expect(mockRepository.addStudent).toHaveBeenCalledWith("course01", "student01");
  });

  test("Бүртгэл хаалттай бол addStudent дуудагдахгүй", async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue({
        id: "course01",
        status: "closed",
        enrolledStudents: [],
      }),
      addStudent: jest.fn(),
    };

    await expect(
      registerStudent(mockRepository, "course01", "student01")
    ).rejects.toThrow("Бүртгэл хаагдсан байна");
    expect(mockRepository.addStudent).not.toHaveBeenCalled();
  });
});
