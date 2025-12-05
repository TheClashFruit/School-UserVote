import { useEffect, useState } from 'react';
import { Card } from './components/Card';
import type { User } from './types';

function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    (async () => {
      const f = await fetch('https://randomuser.me/api/?results=10');
      const d = await f.json();

      setUsers(d.results);
    })();
  }, []);

  return (
    <div className="grid">
      {users.map((u: User) => (
        <Card key={`${u.id.name}-${u.id.value}`} user={u} />
      ))}
    </div>
  )
}

export default App
