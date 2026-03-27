'use client';

import { User } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import Link from 'next/link';

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">{user.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground mb-2">{user.email}</p>
        <p className="text-xs text-muted-foreground mb-4">{user.company.name}</p>
        <Link href={`/users/${user.id}`} className="mt-auto">
          <Button  className="w-full bg-black text-white rounded-lg ">
            View Posts
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}