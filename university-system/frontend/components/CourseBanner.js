import Image from "next/image";

// next/image: хэмжээ, формат, lazy-load-ийг автоматаар оновчилно
export default function CourseBanner({ title, subtitle }) {
  return (
    <section className="hero">
      <Image
        className="hero-img"
        src="/images/course.jpg"
        alt="Хичээлийн удирдлагын системийн баннер"
        width={1600}
        height={600}
        priority
      />
      <div className="hero-overlay">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}