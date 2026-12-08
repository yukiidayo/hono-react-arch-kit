import { Outlet } from 'react-router';

export function ErrorBoundary() {
  return (
    <div role="alert">
      <p>問題が発生しました。前の画面に戻ってやり直してください。</p>
    </div>
  );
}

export default function Frame() {
  return <Outlet />;
}
