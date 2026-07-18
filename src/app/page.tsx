import { redirect } from 'next/navigation';

// Root sends scorekeepers to /admin. The public link people share is /live.
export default function Home() {
  redirect('/admin');
}
