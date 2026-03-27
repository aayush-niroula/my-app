'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useAppStore } from '../store';
import { Post } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Button } from './ui/button';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required').min(3, 'Title must be at least 3 characters'),
  body: z.string().min(1, 'Body is required').min(10, 'Body must be at least 10 characters'),
});

interface PostFormProps {
  userId: number;
}

export function PostForm({ userId }: PostFormProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});
  const addLocalPost = useAppStore((state) => state.addLocalPost);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = postSchema.safeParse({ title, body });
    
    if (!result.success) {
      const fieldErrors: { title?: string; body?: string } = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0] as string;
        if (path === 'title') {
          fieldErrors.title = issue.message;
        }
        if (path === 'body') {
          fieldErrors.body = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});

    const newPost: Post = {
      id: Date.now(),
      userId,
      title,
      body,
    };

  
    const existingPosts = JSON.parse(localStorage.getItem('localPosts') || '[]');
    localStorage.setItem('localPosts', JSON.stringify([...existingPosts, newPost]));

  
    addLocalPost(newPost);

  
    setTitle('');
    setBody('');
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Add New Post</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter post title"
              />
              {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
            </div>

            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="body">Body</Label>
              <Textarea
                id="body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Enter post body"
                rows={4}
              />
              {errors.body && <p className="text-sm text-destructive">{errors.body}</p>}
            </div>

            <Button type="submit" className="w-full">Add Post</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}