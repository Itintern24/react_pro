import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DataTable from 'react-data-table-component';

const AopView = () => {
  const [dataView, setDataView] = useState([]);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    axios
      .post('http://localhost:3000/api/aop-details')
      .then((res) => setDataView(res.data.data))
      .catch((err) => console.error('Error fetching data:', err));
  }, []);

  const columns = [
    { name: 'ID', selector: row => row.aop_details_id, sortable: true },
    { name: 'Branch ID', selector: row => row.branch_id, sortable: true },
    { name: 'Designation ID', selector: row => row.designation_id, sortable: true },
    { name: 'Actual Count', selector: row => row.actual_count, sortable: true },
    { name: 'Special Approval Count', selector: row => row.specialapproval_count, sortable: true },
    { name: 'Consumed Count', selector: row => row.consumed_count, sortable: true },
    { name: 'Consumed Special Approval Count', selector: row => row.consumedspecilaapproval_count, sortable: true },
    { name: 'Status', selector: row => row.status, sortable: true }
  ];

  const filteredData = dataView.filter(item =>
    Object.values(item).some(val =>
      val && String(val).toLowerCase().includes(filterText.toLowerCase())
    )
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>AOP Details Table</h2>
      <input
        type="text"
        placeholder="Search..."
        value={filterText}
        onChange={e => setFilterText(e.target.value)}
        style={{ marginBottom: '10px', padding: '8px', width: '300px' }}
      />
      <DataTable
        columns={columns}
        data={filteredData}
        pagination
        highlightOnHover
        striped
        responsive
      />
    </div>
  );
};

export default AopView;