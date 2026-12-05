import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import db from '../db/db.js';
import ItemDetailCard from './ItemDetailCard.jsx';

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    setStatus('loading');

    getDoc(doc(db, 'items', itemId))
      .then((snapshot) => {
        if (!active) return;
        if (snapshot.exists()) {
          setItem({ id: snapshot.id, ...snapshot.data() });
          setStatus('ready');
        } else {
          setStatus('not-found');
        }
      })
      .catch(() => active && setStatus('error'));

    return () => {
      active = false;
    };
  }, [itemId]);

  if (status === 'loading') return <p>Cargando producto…</p>;
  if (status === 'not-found') return <p>Este producto no existe.</p>;
  if (status === 'error')
    return <p>No se pudo cargar el producto. Intenta de nuevo.</p>;

  return <ItemDetailCard item={item} />;
};

export default ItemDetailContainer;
