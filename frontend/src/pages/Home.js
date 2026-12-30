import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
export default function Home() {
  const [items, setItems] = useState([]);
  useEffect(() => { fetch("http://localhost:5000/api/items").then(r => r.json()).then(setItems).catch(() => {}); }, []);
  return (<main><h1>MERN Full Stack App</h1><p>ADHOC NETWORK Internship Project</p><ItemList items={items} /></main>);
}
