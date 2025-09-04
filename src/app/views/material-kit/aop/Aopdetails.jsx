import React, { useEffect, useState } from 'react';
import api from '../api';

const AopDetails = () => {
  const [details, setDetails] = useState([]);
  const [form, setForm] = useState({
    branch_id: '',
    designation_id: '',
    actual_count: '',
    specialapproval_count: '',
    consumed_count: '',
    consumedspecilaapproval_count: '',
    status: ''
  });

  // Fetch all records
  const fetchDetails = async () => {
    try {
      const res = await api.get('/aop-details');
      setDetails(res.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  // Create new record
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/aop-details', form);
      fetchDetails(); // refresh list
      setForm({ branch_id: '', designation_id: '', actual_count: '', specialapproval_count: '', consumed_count: '', consumedspecilaapproval_count: '', status: '' });
    } catch (err) {
      console.error('Error creating record:', err);
    }
  };

  // Delete record
  const handleDelete = async (id) => {
    try {
      await api.delete(`/aop-details/${id}`);
      fetchDetails();
    } catch (err) {
      console.error('Error deleting record:', err);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  return (
    <div>
      <h2>AOP Details</h2>

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label>{key}</label>
            <input
              type="number"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          </div>
        ))}
        <button type="submit">Add Record</button>
      </form>

      <ul>
        {details.map((item) => (
          <li key={item.aop_details_id}>
            Branch: {item.branch_id}, Designation: {item.designation_id}, Actual: {item.actual_count}
            <button onClick={() => handleDelete(item.aop_details_id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AopDetails;