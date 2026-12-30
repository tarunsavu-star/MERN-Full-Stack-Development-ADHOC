export default function ItemList({ items }) {
  if (!items.length) return <p>No items yet. Add one through the API.</p>;
  return <ul>{items.map(i => <li key={i._id}>{i.name} — {i.description}</li>)}</ul>;
}
