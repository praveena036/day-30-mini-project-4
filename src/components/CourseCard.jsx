 function CourseCard({ title, trainer, duration, fees }) {
  return (
    <div className="course-card">
      <h2>{title}</h2>

      <p><strong>Trainer:</strong> {trainer}</p>
      <p><strong>Duration:</strong> {duration}</p>
      <p><strong>Fees:</strong> ₹{fees}</p>

      <button>Enroll Now</button>
    </div>
  );
}

export default CourseCard;