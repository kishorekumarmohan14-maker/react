import Button from './Button';
import StudentCard from './StudentCard';
import EmployeeCard from './EmployeeCard';
import ProductCard from './ProductCard';
import CourseCard from './CourseCard';

function Content() {
  return (
    <main className="dashboard-content">
      <h1>Dashboard Overview</h1>
      <p>Select a section from the sidebar or review your key metrics below.</p>

      <div className="button-group">
        <Button label="Create Project" onClick={() => alert('Creating project...')} />
        <Button label="Export Report" variant="secondary" onClick={() => alert('Exporting report...')} />
        <Button label="Delete Data" variant="danger" onClick={() => alert('Deleting data...')} />
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-value">1,240</p>
        </div>
        <div className="stat-card">
          <h3>Active Projects</h3>
          <p className="stat-value">18</p>
        </div>
        <div className="stat-card">
          <h3>Tasks Completed</h3>
          <p className="stat-value">94%</p>
        </div>
      </div>

      <h2 className="section-title">Enrolled Students</h2>
      <div className="student-grid">
        <StudentCard name="Aarav Sharma" age={20} course="Computer Science" />
        <StudentCard name="Priya Patel" age={21} course="Data Science" />
        <StudentCard name="Rohan Verma" age={19} course="Web Development" />
      </div>

      <h2 className="section-title">Team Employees</h2>
      <div className="employee-grid">
        <EmployeeCard name="Ananya Iyer" role="Frontend Developer" department="Engineering" />
        <EmployeeCard name="Vikram Nair" role="Product Designer" department="Design" />
        <EmployeeCard name="Meera Krishnan" role="Project Manager" department="Operations" />
      </div>

      <h2 className="section-title">Featured Products</h2>
      <div className="product-grid">
        <ProductCard
          name="Wireless Headphones"
          price="$129.99"
          category="Audio"
          imageUrl="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
        />
        <ProductCard
          name="Mechanical Keyboard"
          price="$89.50"
          category="Accessories"
          imageUrl="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400"
        />
        <ProductCard
          name="Smart Watch"
          price="$199.00"
          category="Wearables"
          imageUrl="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
        />
      </div>

      <h2 className="section-title">Available Courses</h2>
      <div className="course-grid">
        <CourseCard
          title="React Fundamentals"
          instructor="Neha Gupta"
          duration="6 Weeks"
          level="Beginner"
        />
        <CourseCard
          title="Data Structures & Algorithms"
          instructor="Siddharth Rao"
          duration="10 Weeks"
          level="Intermediate"
        />
        <CourseCard
          title="Full-Stack Web Engineering"
          instructor="Karthik Menon"
          duration="12 Weeks"
          level="Intermediate"
        />
        <CourseCard
          title="Machine Learning Foundations"
          instructor="Dr. Kavita Joshi"
          duration="8 Weeks"
          level="Advanced"
        />
      </div>
    </main>
  );
}

export default Content;