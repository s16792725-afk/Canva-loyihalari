import { useState } from 'react'
import './App.css'

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, firstName: 'Asilbek', lastName: 'Abdualiyev', address: 'Toshkent', dob: '2000-01-01', position: 'Senior Developer', positionType: 'senior', salary: '5000', married: 'Ha' },
    { id: 2, firstName: 'Sardor', lastName: 'Rakhimov', address: 'Samarqand', dob: '1995-05-15', position: 'Designer', positionType: 'middle', salary: '3000', married: 'Ha' },
    { id: 3, firstName: 'Aziz', lastName: 'Karimov', address: 'Buxoro', dob: '1998-11-20', position: 'Project Manager', positionType: 'senior', salary: '4500', married: 'Ha' },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [seniorityFilter, setSeniorityFilter] = useState('senior');
  const [cityFilter, setCityFilter] = useState('Samarqand');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: 'Samarqand',
    dob: '',
    position: 'React',
    positionType: 'junior',
    salary: '',
    married: false
  });

  const displayEmployees = employees.filter(emp => {
    const matchesSearch = (emp.firstName + ' ' + emp.lastName).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeniority = seniorityFilter === 'all' || emp.positionType.toLowerCase() === seniorityFilter.toLowerCase();
    const matchesCity = cityFilter === 'all' || emp.address.toLowerCase() === cityFilter.toLowerCase();
    
    return matchesSearch && matchesSeniority && matchesCity;
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newFormData = {
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    };
    
    // Auto-marriage logic: if DOB year < 2004, set married to true, else false
    if (name === 'dob' && value) {
      const birthYear = new Date(value).getFullYear();
      if (birthYear && birthYear < 2004) {
        newFormData.married = true;
      } else if (birthYear && birthYear >= 2004) {
        newFormData.married = false;
      }
    }
    
    setFormData(newFormData);
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const newEmployee = {
      id: Date.now(),
      ...formData,
      married: formData.married ? 'Ha' : 'Yo\'q'
    };
    setEmployees([...employees, newEmployee]);
    setIsModalOpen(false);
    
    // Reset filters to show the new employee
    setSeniorityFilter('all');
    setCityFilter('all');
    setSearchTerm('');

    setFormData({
      firstName: '',
      lastName: '',
      address: 'Bukhara',
      dob: '',
      position: 'React',
      positionType: 'junior',
      salary: '',
      married: false
    });
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="container">
      <div className="filter-header">
        <input 
          type="text" 
          placeholder="F.I.Sh" 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select 
          className="select-filter select-seniority"
          value={seniorityFilter}
          onChange={(e) => setSeniorityFilter(e.target.value)}
        >
          <option value="all">Barchasi</option>
          <option value="senior">senior</option>
          <option value="middle">middle</option>
          <option value="junior">junior</option>
        </select>
        <select 
          className="select-filter select-city"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
        >
          <option value="all">Barchasi</option>
          <option value="Samarqand">Samarqand</option>
          <option value="Toshkent">Toshkent</option>
          <option value="Buxoro">Buxoro</option>
        </select>
        <button className="btn-add" onClick={() => setIsModalOpen(true)}>Qo'shish</button>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th style={{width: '40px'}}>No</th>
              <th>Ism</th>
              <th>Familiya</th>
              <th>Manzil</th>
              <th>Tug'ilgan kuni</th>
              <th>Lavozim</th>
              <th>Lavozim turi</th>
              <th>Maoshi</th>
              <th>Uylanganmi</th>
              <th style={{textAlign: 'center'}}>Faoliyat</th>
            </tr>
          </thead>
          <tbody>
            {displayEmployees.length > 0 ? (
              displayEmployees.map((emp, index) => (
                <tr key={emp.id}>
                  <td>{index + 1}</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.address}</td>
                  <td className="nowrap">{emp.dob}</td>
                  <td>{emp.position}</td>
                  <td>{emp.positionType}</td>
                  <td>${emp.salary}</td>
                  <td>{emp.married}</td>
                  <td className="actions-cell">
                    <button className="btn-action edit" title="Tahrirlash">Edit</button>
                    <button className="btn-action delete" title="O'chirish" onClick={() => deleteEmployee(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="no-data">Ma'lumot topilmadi</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>O'quvchining ma'lumotlari</h2>
              <button className="close-icon" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleAddEmployee}>
              <div className="form-group">
                <label>Ismini kiriting:</label>
                <input 
                  type="text" 
                  name="firstName" 
                  placeholder="Ism" 
                  required 
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Familiyangizni kiriting:</label>
                <input 
                  type="text" 
                  name="lastName" 
                  placeholder="Familiya" 
                  required 
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Manzilni tanlang</label>
                <select name="address" value={formData.address} onChange={handleInputChange}>
                  <option value="Samarqand">Samarqand</option>
                  <option value="Toshkent">Toshkent</option>
                  <option value="Buxoro">Buxoro</option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Tug'ilgan kuni</label>
                  <input 
                    type="date" 
                    name="dob" 
                    required 
                    value={formData.dob}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Lavozim</label>
                  <select name="position" value={formData.position} onChange={handleInputChange}>
                    <option value="React">React</option>
                    <option value="Vue">Vue</option>
                    <option value="Angular">Angular</option>
                    <option value="NodeJS">NodeJS</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Lavozim turi</label>
                  <select name="positionType" value={formData.positionType} onChange={handleInputChange}>
                    <option value="junior">junior</option>
                    <option value="middle">middle</option>
                    <option value="senior">senior</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Maoshi</label>
                  <input 
                    type="number" 
                    name="salary" 
                    required 
                    value={formData.salary}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="married" 
                  name="married" 
                  checked={formData.married}
                  onChange={handleInputChange}
                />
                <label htmlFor="married">Uylanganmi ?</label>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-close" onClick={() => setIsModalOpen(false)}>Yopish</button>
                <button type="submit" className="btn-submit">Qo'shish</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
