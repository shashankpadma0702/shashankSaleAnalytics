import { useState, useEffect } from 'react';
import { fetchReports } from '../services/api';

export default function useFetchReport() {
  const [reports, setReports] = useState([]);
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    fetchReports().then(({ data }) => {
      setReports(data);
      setLatest(data[0]);
    });
  }, []);

  return { reports, latest };
}