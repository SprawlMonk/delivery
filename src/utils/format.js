const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});

export const formatPrice = (value) => currency.format(Number(value) || 0);

export const imagePath = (fileName) => `/img/${fileName}`;
