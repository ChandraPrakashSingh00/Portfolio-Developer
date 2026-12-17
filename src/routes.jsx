import { Navigate, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import About from './pages/About';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

/** Keeps links shared before /projects became /products working. */
function OldProjectLink() {
  const { slug } = useParams();
  return <Navigate replace to={slug ? `/products/${slug}` : '/products'} />;
}

export const routes = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Projects /> },
      { path: 'products/:slug', element: <ProjectDetail /> },
      { path: 'projects/:slug?', element: <OldProjectLink /> },
      { path: 'services', element: <Services /> },
      { path: 'services/:slug', element: <ServiceDetail /> },
      { path: 'about', element: <About /> },
      { path: 'skills', element: <Skills /> },
      { path: 'experience', element: <Experience /> },
      { path: 'certificates', element: <Certificates /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];
