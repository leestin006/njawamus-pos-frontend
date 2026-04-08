import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Typography, Paper } from '@mui/material';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function InventoryPage() {
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/products?lowStock=true`)
      .then((response) => response.json())
      .then((data) => setLowStockProducts(data))
      .catch((error) => console.error('Error fetching low-stock products:', error));
  }, []);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Low Stock Inventory
      </Typography>
      <Paper>
        <List>
          {lowStockProducts.map((product) => (
            <ListItem key={product._id || product.id}>
              <ListItemText primary={product.name} secondary={`Stock: ${product.stock}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </div>
  );
}

export default InventoryPage;