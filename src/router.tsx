import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import Protocol from './pages/Protocol';
import Systems from './pages/Systems';
import Augments from './pages/Augments';
import FieldOps from './pages/FieldOps';
import InitLink from './pages/InitLink';

export const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: '/protocol', Component: Protocol },
  { path: '/systems', Component: Systems },
  { path: '/augments', Component: Augments },
  { path: '/field-ops', Component: FieldOps },
  { path: '/verify', Component: InitLink },
]);
