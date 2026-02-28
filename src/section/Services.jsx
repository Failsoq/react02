import React from 'react'
import { Truck, Package, Shield, Clock, MapPin, Headphones, PackageCheck, Snowflake, DollarSign } from 'lucide-react';
const Services = () => {
  const servicios = [
  { icon: <Truck size={40} />, titulo: 'Transporte de Carga', desc: 'Servicio nacional e internacional con flota propia', color: '#4361ee' },
  { icon: <Package size={40} />, titulo: 'Almacenamiento', desc: 'Bodegas climatizadas y seguras', color: '#f72585' },
  { icon: <Shield size={40} />, titulo: 'Carga Asegurada', desc: 'Protección total para tu mercancía', color: '#4cc9f0' },
  { icon: <Clock size={40} />, titulo: 'Entrega Express', desc: 'Servicio 24/48 horas', color: '#f8961e' },
  { icon: <MapPin size={40} />, titulo: 'Rastreo GPS', desc: 'Seguimiento en tiempo real', color: '#43aa8b' },
  { icon: <Headphones size={40} />, titulo: 'Soporte 24/7', desc: 'Atención al cliente permanente', color: '#9c89b8' },
  { icon: <PackageCheck size={40} />, titulo: 'Cross-Docking', desc: 'Transferencia directa sin almacenamiento', color: '#f77f00' },
    { icon: <Snowflake size={40} />, titulo: 'Flete Refrigerado', desc: 'Carga viva y perecederos', color: '#00d4aa' },
    { icon: <DollarSign size={40} />, titulo: 'Gestión de Costos', desc: 'Optimización rutas y presupuestos', color: '#8338ec' }
    ];


  return (
      <section className="py-5 position-relative overflow-hidden">
      {/* Background grunge */}
      <div className="position-absolute inset-0 bg-dark opacity-20"></div>
      
      <div className="container py-5 position-relative z-10">
        <div className="text-center mb-8">
          <span className="badge px-6 py-4 mb-5 fs-4 fw-black text-warning border-4 border-warning position-relative d-inline-block"
                style={{
                  fontFamily: '"Arial Black", sans-serif',
                  letterSpacing: '3px',
                  textShadow: '3px 3px 0 #000',
                  background: 'rgba(255,193,7,0.2)',
                  backdropFilter: 'blur(12px)'
                }}>
            NO BULLSHIT SERVICES
          </span>
          <h2 className="display-3 fw-black mb-4 lh-1 position-relative" 
              style={{
                fontSize: 'clamp(3rem, 8vw, 6rem)',
                fontFamily: '"Arial Black", sans-serif',
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: '#fff',
                textShadow: '4px 4px 0 #000, 6px 6px 0 rgba(255,165,0,0.3)'
              }}>
            GRIND YOUR LOGISTICS
          </h2>
          <p className="lead text-white-75 fs-4 fw-medium mx-auto opacity-90" 
            style={{maxWidth: '700px', fontSize: '1.3rem'}}>
            Rompemos el asfalto desde 2009. Flota heavy-duty que NUNCA falla.
          </p>
        </div>

        <div className="row g-5">
          {servicios.map((servicio, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className={`service-card h-100 position-relative overflow-hidden p-6 rounded-4 border-0 transition-all ${index % 3 === 0 ? '-rotate-2 hover:rotate-1' : index % 3 === 1 ? 'rotate-1 hover:-rotate-1' : 'rotate-3 hover:-rotate-3'}`}
                  style={{
                    background: `linear-gradient(135deg, rgba(255,255,255,0.08), rgba(0,0,0,0.4))`,
                    backdropFilter: 'blur(16px)',
                    border: '2px solid rgba(255,255,255,0.15)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    transformOrigin: 'center center'
                  }}>
                
                {/* Icono oversized punk */}
                <div className="position-relative d-inline-flex mb-5 p-5 rounded-full shadow-2xl border-4 border-white-20"
                    style={{
                      backgroundColor: `${servicio.color}25`,
                      color: servicio.color,
                      transform: index % 2 ? 'rotate(-15deg)' : 'rotate(15deg)',
                      boxShadow: `0 12px 40px ${servicio.color}30`
                    }}>
                  <div className="position-relative z-10 w-20 h-20 d-flex align-items-center justify-content-center">
                    {servicio.icon}
                  </div>
                </div>

                {/* Título punk */}
                <h3 className="h3 fw-black mb-4 text-white uppercase fs-2 lh-1 position-relative"
                    style={{
                      fontFamily: '"Arial Black", sans-serif',
                      letterSpacing: '2px',
                      textShadow: '2px 2px 0 #000'
                    }}>
                  {servicio.titulo}
                </h3>

                {/* Descripción */}
                <p className="text-white-75 mb-5 fs-5 fw-medium lh-lg opacity-90" style={{lineHeight: '1.6'}}>
                  {servicio.desc}
                </p>

                {/* Link agresivo */}
                <a href="#" className="d-inline-flex align-items-center gap-2 fw-black fs-5 text-decoration-none position-relative overflow-hidden"
                  style={{
                    color: servicio.color,
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontFamily: '"Arial Black", sans-serif'
                  }}>
                  GRIND IT →
                  <div className="position-absolute inset-0 bg-gradient opacity-0 hover:opacity-20 transition-all" 
                      style={{background: `linear-gradient(45deg, ${servicio.color}, ${servicio.color}dd)`}}></div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .service-card:hover {
          transform: translateY(-12px) scale(1.02) !important;
          box-shadow: 0 30px 80px rgba(0,0,0,0.7) !important;
          border-color: rgba(255,193,7,0.5) !important;
        }
        
        @keyframes grind {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(2deg) scale(1.02); }
        }
        
        .service-card:nth-child(1):hover { animation: grind 0.6s ease-in-out; }
        .service-card:nth-child(3):hover { animation: grind 0.6s ease-in-out 0.1s; }
        .service-card:nth-child(5):hover { animation: grind 0.6s ease-in-out 0.2s; }
      `}</style>
    </section>
  )
}

export default Services