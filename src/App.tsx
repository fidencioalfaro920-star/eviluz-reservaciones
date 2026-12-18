import { usePathname } from '@/lib/navigation';
import { AdminPage } from '@/pages/AdminPage';
import { HomePage } from '@/pages/HomePage';
import { ReceiptUploadPage } from '@/pages/ReceiptUploadPage';
import { RequestPage } from '@/pages/RequestPage';

function App() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) return <AdminPage />;
  if (pathname.startsWith('/reservar')) return <RequestPage />;
  if (pathname.startsWith('/comprobante')) return <ReceiptUploadPage />;
  return <HomePage />;
}

export default App;
