import { Card, CardContent } from './ui/card';

export function ErrorDisplay({ message = 'Something went wrong' }: { message?: string }) {
  return (
    <div className="flex items-center justify-center p-8">
      <Card className="border-destructive">
        <CardContent className="pt-6 text-center text-destructive">
          <p className="font-semibold">Error</p>
          <p>{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}