import React from 'react'
import { Truck, Gauge, Weight, Fuel, Users, Calendar } from 'lucide-react';

const Flota = () => {
    const vehiculos = [
        {
            nombre: 'Turbo 3000',
            tipo: 'Camión 3/4',
            capacidad: '3.5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '35 L/100km',
            transmision: 'Manual 6 vel',
            disponible: true
        },
        {
            nombre: 'CargoMaster',
            tipo: 'Camión 3/4',
            capacidad: '5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2024,
            consumo: '40 L/100km',
            transmision: 'Manual 8 vel',
            disponible: true
        },
        {
            nombre: 'FrigoPlus',
            tipo: 'Refrigerado',
            capacidad: '4 toneladas',
            imagen: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '45 L/100km',
            transmision: 'Manual 6 vel',
            disponible: false
        },
        {
            nombre: 'MegaTrailer',
            tipo: 'Trailer',
            capacidad: '15 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2024,
            consumo: '50 L/100km',
            transmision: 'Manual 12 vel',
            disponible: true
        }
    ];
  return (
        <section className="py-5 position-relative overflow-hidden">
        <hr className='my-5 border-warning border-4 opacity-50' />
        
        {/* Grunge overlay */}
        <div className="position-absolute inset-0 bg-dark opacity-15"></div>
        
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
                FLEET READY TO GRIND
            </span>
            <h2 className="display-3 fw-black mb-4 lh-1 position-relative" 
                style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    fontFamily: '"Arial Black", sans-serif',
                    letterSpacing: '-0.03em',
                    textTransform: 'uppercase',
                    color: '#fff',
                    textShadow: '4px 4px 0 #000, 8px 8px 0 rgba(255,165,0,0.4)'
                }}>
                BEASTS ON THE ROAD
            </h2>
            <p className="lead text-white fs-4 fw-medium mx-auto opacity-90" 
                style={{maxWidth: '700px', fontSize: '1.4rem', color: 'rgba(255,255,255,0.9)'}}>
                Máquinas listas para romper asfalto. Tecnología heavy-duty, cero fallos.
            </p>
            </div>

            <div className="row g-5">
            {vehiculos.map((vehiculo, index) => (
                <div className="col-md-6 col-lg-3" key={index}>
                <div className={`vehicle-card h-100 position-relative overflow-hidden p-5 rounded-4 border-0 transition-all ${index % 4 === 0 ? '-rotate-3 hover:rotate-1' : index % 4 === 1 ? 'rotate-2 hover:-rotate-1' : index % 4 === 2 ? '-rotate-1 hover:rotate-2' : 'rotate-1 hover:-rotate-2'}`}
                    style={{
                        background: `linear-gradient(135deg, rgba(30,30,30,0.95), rgba(10,10,10,0.9))`,
                        backdropFilter: 'blur(20px)',
                        border: '3px solid rgba(255,255,255,0.15)',
                        boxShadow: '0 25px 80px rgba(0,0,0,0.7)',
                        transformOrigin: 'center'
                    }}>
                    
                    {/* Imagen con overlay punk */}
                    <div className="position-relative mb-4 rounded-3 overflow-hidden border-4 border-warning border-opacity-30">
                    <img 
                        src={vehiculo.imagen} 
                        alt={vehiculo.nombre} 
                        className="img-fluid w-100" 
                        style={{ 
                        height: '220px', 
                        objectFit: 'cover',
                        filter: 'brightness(0.8) contrast(1.2)',
                        transition: 'all 0.4s ease'
                        }} 
                    />
                    
                    {/* Badge status punk */}
                    <span className={`position-absolute top-3 end-3 px-4 py-2 fw-black fs-6 border-3 rounded-0 text-uppercase letter-spacing-2 shadow-lg ${
                        vehiculo.disponible ? 'bg-warning text-dark border-warning' : 'bg-dark text-white-50 border-dark'
                    }`}
                    style={{
                        transform: 'rotate(12deg) translate(15px, -15px)',
                        fontFamily: '"Arial Black", sans-serif'
                    }}>
                        {vehiculo.disponible ? 'READY' : 'GRINDING'}
                    </span>
                    
                    {/* Graffiti placa */}
                    <div className="position-absolute bottom-2 start-2 px-3 py-1 bg-warning text-dark fw-bold fs-6 rounded-none shadow-lg"
                        style={{transform: 'rotate(-8deg)'}}>
                        ID: {index + 1}
                    </div>
                    </div>

                    {/* Título chunky */}
                    <h3 className="h4 fw-black mb-3 text-white uppercase fs-3 lh-1 position-relative"
                        style={{
                        fontFamily: '"Arial Black", sans-serif',
                        letterSpacing: '2px',
                        textShadow: '2px 2px 0 #000'
                        }}>
                    {vehiculo.nombre}
                    </h3>

                    <p className="text-warning fw-bold mb-4 fs-6 text-uppercase letter-spacing-1 opacity-90">
                    {vehiculo.tipo}
                    </p>

                    {/* Specs stickers */}
                    <div className="d-flex flex-wrap gap-2 mb-4">
                    <span className="badge p-3 fs-6 fw-bold border-2 border-white-30 d-flex align-items-center gap-2 bg-white bg-opacity-10 backdrop-blur-sm rotate-6"
                            style={{minWidth: '90px', fontFamily: '"Arial Black", sans-serif'}}>
                        <Weight size={16} className="text-warning" /> {vehiculo.capacidad}
                    </span>
                    <span className="badge p-3 fs-6 fw-bold border-2 border-white-30 d-flex align-items-center gap-2 bg-white bg-opacity-10 backdrop-blur-sm -rotate-4"
                            style={{minWidth: '90px', fontFamily: '"Arial Black", sans-serif'}}>
                        <Calendar size={16} className="text-warning" /> {vehiculo.año}
                    </span>
                    <span className="badge p-3 fs-6 fw-bold border-2 border-white-30 d-flex align-items-center gap-2 bg-white bg-opacity-10 backdrop-blur-sm rotate-3"
                            style={{minWidth: '90px', fontFamily: '"Arial Black", sans-serif'}}>
                        <Gauge size={16} className="text-warning" /> {vehiculo.consumo}
                    </span>
                    </div>

                    <hr className='my-4 border-warning border-2 opacity-50' />

                    {/* Footer punk */}
                    <div className="d-flex justify-content-between align-items-center">
                    <small className="text-white-50 fw-bold text-uppercase letter-spacing-1 flex-shrink-0"
                            style={{fontFamily: '"Arial Black", sans-serif'}}>
                        <Users size={16} className="me-1 text-warning" />
                        2 CREW
                    </small>
                    <button className="btn px-5 py-3 fs-5 fw-black text-uppercase position-relative overflow-hidden border-3 border-warning"
                            style={{
                                background: 'linear-gradient(45deg, #F0B90B, #FF8C00)',
                                boxShadow: '0 8px 25px rgba(240,185,11,0.4)',
                                fontFamily: '"Arial Black", sans-serif',
                                letterSpacing: '2px',
                                color: '#000'
                            }}>
                        GRIND IT
                    </button>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>

        <style jsx>{`
            .vehicle-card:hover img {
            filter: brightness(1) contrast(1.3) !important;
            transform: scale(1.05);
            }
            
            .vehicle-card:hover {
            transform: translateY(-15px) scale(1.03) !important;
            box-shadow: 0 40px 100px rgba(0,0,0,0.8) !important;
            border-color: rgba(255,193,7,0.8) !important;
            }
            
            .vehicle-card img {
            transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            }
            
            @keyframes grindPulse {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.05) rotate(1deg); }
            }
            
            .vehicle-card:nth-child(odd):hover {
            animation: grindPulse 0.6s ease-in-out;
            }
        `}</style>
        </section>
  )
}

export default Flota