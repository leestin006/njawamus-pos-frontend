import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function ReportsPage() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/transactions/report`)
      .then((response) => response.json())
      .then((data) => setReports(data))
      .catch((error) => console.error('Error fetching reports:', error));
  }, []);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Sales Reports
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Total Sales</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reports.map((report, index) => (
              <TableRow key={index}>
                <TableCell>{report.date}</TableCell>
                <TableCell>${report.totalSales}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default ReportsPage;