import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import db from '../db/db.js';
import BasicCard from './Card.jsx';

const getItems = async (categoryId) => {
  const itemsRef = collection(db, 'items');
  const q = categoryId
    ? query(itemsRef, where('category', '==', categoryId))
    : itemsRef;
  const snapshot = await getDocs(q);
  return snapshot.docs.map((itemDB) => ({ id: itemDB.id, ...itemDB.data() }));
};

const ItemListContainer = () => {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    setStatus('loading');

    getItems(categoryId)
      .then((data) => {
        if (!active) return;
        setItems(data);
        setStatus('ready');
      })
      .catch(() => active && setStatus('error'));

    return () => {
      active = false;
    };
  }, [categoryId]);

  if (status === 'loading') return <p>Cargando productos…</p>;
  if (status === 'error') return <p>No se pudieron cargar los productos.</p>;
  if (items.length === 0) return <p>No hay productos en esta categoría.</p>;

  return (
    <>
      {categoryId && <h1 className="h3 mb-3">{categoryId}</h1>}
      <div className="ItemCards">
        {items.map((item) => (
          <BasicCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
};

export default ItemListContainer;
