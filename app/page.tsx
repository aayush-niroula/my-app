import { fetchUsers } from '../lib/api';
import { User } from '../types';
import { UserList } from './UserList';

export const dynamic = 'force-dynamic';

async function getUsers(): Promise<User[]> {
  try {
    const users = await fetchUsers();
    return users;
  } catch {
    return [];
  }
}

export default async function Home() {
  const users = await getUsers();

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
      <UserList initialUsers={users} />
    </div>
  );
}
