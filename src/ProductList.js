import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => setProducts([]));
  }, []);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Product List
      </Typography>
      {products.length === 0 ? (
        <Typography>No products found or backend not connected.</Typography>
      ) : (
        <Grid container spacing={2}>
          {products.map(product => (
            <Grid item xs={12} sm={6} md={4} key={product._id || product.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography>Price: ${product.price}</Typography>
                  <Typography>Stock: {product.stock}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
}

export default ProductList;