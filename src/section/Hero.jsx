import React from 'react'
import { Truck, Shield, Clock, MapPin } from 'lucide-react';
const Hero = () => {
  return (
    
      <section className="min-vh-100 d-flex align-items-center overflow-hidden position-relative" 
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(20,20,20,0.95), rgba(40,10,10,0.9)), 
                                  url('img/semi-truck-highway-sunset.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '100px 0'
              }}>
        
        {/* Overlay efectos */}
        <div className="position-absolute inset-0 bg-dark opacity-30"></div>

        <div className="container position-relative z-10">
          <div className="row g-5 align-items-center">
            {/* Columna izquierda */}
            <div className="col-lg-7">
              <div className="pe-lg-5">
                <span className="badge px-5 py-3 mb-5 fs-5 fw-bold text-warning border-4 border-warning position-relative" 
                      style={{
                        fontFamily: '"Arial Black", sans-serif',
                        letterSpacing: '2px',
                        textShadow: '2px 2px 0 #000',
                        background: 'rgba(255,255,255,0.15)',
                        backdropFilter: 'blur(10px)'
                      }}>
                  SKATE THE ROADS SINCE '09
                </span>

                <h1 className="display-1 fw-black mb-5 lh-1 position-relative" 
                    style={{
                      fontSize: 'clamp(4rem, 10vw, 9rem)',
                      fontFamily: '"Arial Black", sans-serif',
                      letterSpacing: '-0.05em',
                      textTransform: 'uppercase',
                      color: '#fff',
                      textShadow: '4px 4px 0 #000'
                    }}>
                  <span>TRUCKS</span><br/>
                  <span className="position-relative d-inline-block">
                    THAT GRIND
                    <div className="position-absolute inset-0 bg-warning opacity-30 -skew-x-12 -rotate-2 z-1" 
                        style={{top: '0.5rem', left: '-1rem', width: '110%', height: '120%'}}></div>
                  </span>
                </h1>

                <p className="lead text-white fs-4 mb-6 opacity-90 fw-medium" style={{maxWidth: '32rem', lineHeight: '1.4'}}>
                  15 años rompiendo asfalto. Flota heavy-duty, GPS hardcore, entregas que NUNCA fallan.{' '}
                  <span className="text-warning fw-black">NO BULLSHIT LOGISTICS.</span>
                </p>

                {/* Features limpios */}
                <div className="row g-4 mb-6">
                  {[
                    {icon: 'Truck', title: '50+ BEASTS', desc: 'Heavy Duty'},
                    {icon: 'Shield', title: 'FULL COVERAGE', desc: 'No Risk'},
                    {icon: 'Clock', title: '99% ON POINT', desc: 'Never Late'},
                    {icon: 'MapPin', title: 'GPS TRACKING', desc: 'Live Grind'}
                  ].map((feat, i) => (
                    <div key={i} className="col-sm-6">
                      <div className={`p-4 rounded-3 position-relative transition-all ${i%2 ? 'hover:rotate-1' : 'hover:-rotate-1'}`}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '2px solid rgba(255,255,255,0.3)',
                            backdropFilter: 'blur(10px)'
                          }}>
                        <div className="d-flex align-items-center gap-3">
                          <div className="p-3 rounded-full bg-warning shadow-lg" style={{minWidth: '60px'}}>
                            <Truck size={26} className="text-dark" />
                          </div>
                          <div>
                            <h6 className="fw-black mb-1 text-white uppercase fs-6" style={{letterSpacing: '1px'}}>
                              {feat.title}
                            </h6>
                            <p className="text-warning fw-bold mb-0 uppercase fs-6" style={{letterSpacing: '2px'}}>
                              {feat.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Botones corregidos */}
                <div className="d-flex gap-4 flex-wrap">
                  <a href="#contacto" className="btn px-6 py-4 fs-5 fw-bold text-dark text-uppercase position-relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(45deg, #F0B90B, #FF8C00)',
                      border: '3px solid #fff',
                      boxShadow: '0 12px 40px rgba(240,185,11,0.6)',
                      fontFamily: '"Arial Black", sans-serif',
                      letterSpacing: '2px'
                    }}>
                    GRIND NOW
                  </a>
                  <a href="#servicios" className="btn btn-outline-light btn-lg px-6 py-4 fs-5 fw-bold text-uppercase border-3"
                    style={{letterSpacing: '2px', fontFamily: '"Arial Black", sans-serif'}}>
                    SEE THE FLEET
                  </a>
                </div>
              </div>
            </div>

            {/* Columna derecha - Visual limpio */}
            <div className="col-lg-5">
              <div className="position-relative">
                <div className="truck-main position-relative mx-auto rounded-4 overflow-hidden shadow-2xl border-4 border-warning border-opacity-50 transform -rotate-3"
                    style={{maxWidth: '420px'}}>
                  <img src="img/semi-truck-highway-sunset.jpg" alt="TRUCK GRIND" className="img-fluid w-100" />
                  <div className="position-absolute top-10% end-5% p-3 bg-warning text-dark fw-bold fs-2 rounded shadow-lg rotate-12"
                      style={{transform: 'rotate(15deg)'}}>
                    15YRS
                  </div>
                </div>

                {/* Stats circulares */}
                <div className="position-absolute bottom-0 end-0 me-4 mb-4">
                  <div className="bg-white p-3 rounded-circle shadow-2xl border-4 border-warning d-flex flex-column align-items-center"
                      style={{width: '100px', height: '100px'}}>
                    <h3 className="fw-black text-warning mb-0 fs-3 mt-1">5K</h3>
                    <p className="text-black fw-bold fs-6 mb-0 uppercase" style={{letterSpacing: '1px'}}>KILLS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
}

export default Hero