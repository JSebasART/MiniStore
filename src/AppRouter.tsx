// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import AuthForm from './features/auth/components/authForm'; 
import PrivateRoute from './components/privateRoute';     
import ArticuloCrear from './features/articulos/components/articuloCrear';         
import ArticuloDetalle from './features/articulos/components/articuloDetalle';
import ArticuloEditar from './features/articulos/components/articuloEditar';
import ArticulosList from './features/articulos/components/articulosList';  

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthForm />} /> 
      
      <Route path="/dashboard"element={<PrivateRoute><ArticulosList /></PrivateRoute>}/>
      <Route path="/crear"element={<PrivateRoute><ArticuloCrear /></PrivateRoute>}/>
      <Route path="/detalle/:id"element={<PrivateRoute><ArticuloDetalle /></PrivateRoute>}/>
      <Route path="/editar/:id"element={<PrivateRoute>  <ArticuloEditar /></PrivateRoute>}/>
      
      <Route path="*" element={<h1>404 | Página No Encontrada</h1>} />
    </Routes>
  );
}

export default App;