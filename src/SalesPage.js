import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function SalesPage() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/transactions/daily`)
      .then((response) => response.json())
      .then((data) => setSales(data))
      .catch((error) => console.error('Error fetching sales:', error));
  }, []);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Daily Sales
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Transaction ID</TableCell>
              <TableCell>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sales.map((sale) => (
              <TableRow key={sale._id || sale.id}>
                <TableCell>{sale._id || sale.id}</TableCell>
                <TableCell>${sale.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default SalesPage;