import { useState } from 'react';
import { supabase, supabaseConfigPresent } from '../lib/supabase';
export default function App() {
  const [status, setStatus] = useState('Aún no se ha probado la conexión.');
  const [busy, setBusy] = useState(false);
  async function testConnection() {
    if (!supabaseConfigPresent || !supabase) { setStatus('Falta configurar las variables de entorno y reiniciar la aplicación.'); return; }
    setBusy(true); setStatus('Probando conexión…');
    try {
      const url = import.meta.env.VITE_SUPABASE_URL as string;
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
      const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
      if (!response.ok) throw new Error(`Respuesta HTTP ${response.status}`);
      setStatus('Conexión con el servicio de autenticación de Supabase confirmada. La base de datos y sus permisos aún deben configurarse.');
    } catch (error) { setStatus(`No se pudo confirmar la conexión: ${error instanceof Error ? error.message : 'error desconocido'}`); }
    finally { setBusy(false); }
  }
  return <main className="wrap"><header><div className="mark">APR</div><div><p className="eyebrow">PLATAFORMA DE SEGURIDAD Y SALUD EN EL TRABAJO</p><h1>Gestión del APR</h1><p className="sub">Panel inicial de configuración</p></div></header><section className="panel"><h2>Conexión de servicios</h2><p>Primero conectaremos Supabase; luego configuraremos acceso de usuarios, empresas y módulos preventivos.</p><div className="status"><strong>Configuración:</strong> {supabaseConfigPresent ? 'Variables detectadas' : 'Pendiente de variables de entorno'}<br/><strong>Resultado:</strong> {status}</div><button onClick={testConnection} disabled={busy}>{busy ? 'Probando…' : 'Probar conexión con Supabase'}</button></section><section className="grid"><article><span>01</span><h3>Empresas y usuarios</h3><p>Separación de información y permisos por empresa.</p></article><article><span>02</span><h3>Gestión preventiva</h3><p>Inspecciones, capacitaciones, EPP e informes.</p></article><article><span>03</span><h3>Control normativo</h3><p>Seguimiento de requisitos y acciones correctivas.</p></article></section><footer>Versión inicial de desarrollo · No usar todavía para registros reales.</footer></main>;
}