import { Post } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-md">{post.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{post.body}</p>
      </CardContent>
    </Card>
  );
}
