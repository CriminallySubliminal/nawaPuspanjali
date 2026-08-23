import type { RouteRecord } from 'vite-react-ssg';
import { Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Landing } from './pages/Landing';
import { ProductDetail } from './pages/ProductDetail';
import { Products } from './pages/Products';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { products } from './data/catalog';

export const routes: RouteRecord[] = [
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Landing /> },
            { path: 'products', element: <Products /> },
            { path: 'brands', element: <Navigate to="/products" replace /> },
            {
                path: 'notebooks/:notebookSlug',
                element: <ProductDetail />,
                getStaticPaths: () => products.map(p => `notebooks/${p.slug}`),
            },
            { path: 'about', element: <About /> },
            { path: 'contact', element: <Contact /> },
            { path: 'terms', element: <Terms /> },
            { path: 'privacy', element: <Privacy /> },
        ],
    },
];
