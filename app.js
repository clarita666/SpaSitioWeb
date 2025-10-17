// Contenido de las vistas
const views = {
    nuestrospa: `
<div id="carouselExampleDark" class="carousel carousel-dark slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active" data-bs-interval="2000">
      <img src="img/masajescarrusel1.png" class="d-block w-100" alt="...">
      <div class="carousel-caption d-none d-md-block">
        <h5>Relájate y Renueva tu Energía</h5>
        <p>Descubrí nuestros tratamientos exclusivos para rostro, cuerpo y mente.</p>
      </div>
    </div>
    <div class="carousel-item" data-bs-interval="2000">
      <img src="img/productoscarrusel.webp" class="d-block w-100" alt="...">
      <div class="carousel-caption d-none d-md-block">
        <h5>Relájate y Renueva tu Energía</h5>
        <p>Descubrí nuestros tratamientos exclusivos para rostro, cuerpo y mente.</p>
      </div>
    </div>
    <div class="carousel-item" data-bs-interval="2000">
      <img src="img/caracarrusel.jpg" class="d-block w-100" alt="...">
      <div class="carousel-caption d-none d-md-block">
        <h5>Relájate y Renueva tu Energía</h5>
        <p>Descubrí nuestros tratamientos exclusivos para rostro, cuerpo y mente.</p>
      </div>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

<section class="bienvenida">
  <div class="container text-center">
    <h1>Bienvenida a Vida Sana Spa</h1>
    <p>
      Descubrí el equilibrio perfecto entre cuidado y relajación.  
      Ofrecemos productos premium para el rostro, el cuerpo y aceites naturales,  
      pensados para nutrir tu piel y armonizar tus sentidos.  
      Tu bienestar es nuestra prioridad.
    </p>
  </div>
</section>

<div class="container my-5">
  <div class="row text-center">
    <div class="col-md-4 mb-4">
      <div class="p-3 border rounded shadow-sm" style="background-color: #f8b0a6cb">
        <h5 class="fw-bold" style="color:#4e2b2a">ENVÍO GRATIS</h5>
        <p class="text-muted">Verificá los montos disponibles para envío gratis a domicilio o punto de retiro.</p>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="p-3 border rounded shadow-sm"style="background-color: #f8b0a6cb">
        <h5 class="fw-bold" style="color: #4e2b2a">ESCRIBINOS</h5>
        <p class="text-muted">Te ayudamos a elegir los mejores productos para tu piel.</p>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="p-3 border rounded shadow-sm" style="background-color: #f8b0a6cb">
        <h5 class="fw-bold" style="color: #4e2b2a">3 CUOTAS SIN INTERÉS</h5>
        <p class="text-muted">Aprovechá y pagá con comodidad tus productos de spa.</p>
      </div>
    </div>
  </div>
</div>
    `,

    productos: `
<div class="container my-5">
  <h2 class="mb-4 text-center">Productos en Aceites</h2>
  <div class="row row-cols-1 row-cols-md-2 g-4">
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/aceite de coco.jpg" class="img-fluid rounded-start" alt="Aceite de coco">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Aceite de Coco</h5>
              <p class="card-text">Extracto natural de coco, alta viscosidad e hidratación profunda.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/aceitedejojoba.jpg" class="img-fluid rounded-start" alt="Aceite de jojoba">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Aceite de Jojoba</h5>
              <p class="card-text">Equilibra la piel, regula la grasa y aporta suavidad.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/aceitedemosqueta.avif" class="img-fluid rounded-start" alt="Aceite de rosa mosqueta">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Aceite de Mosqueta</h5>
              <p class="card-text">Regenerador celular natural, ideal para cicatrices y manchas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/aceitedepalta.jpg" class="img-fluid rounded-start" alt="Aceite de palta">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Aceite de Palta</h5>
              <p class="card-text">Regenerador celular natural, ideal para cicatrices y manchas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <h2 class="mt-5 mb-4 text-center">Productos para Cuerpo</h2>
  <div class="row row-cols-1 row-cols-md-2 g-4">
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/cremaexfoliante.jpg" class="img-fluid rounded-start" alt="Exfoliante corporal">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Crema Exfoliante</h5>
              <p class="card-text">Limpieza profunda y revitalización de la piel.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/cremahidratante.webp" class="img-fluid rounded-start" alt="Crema hidratante">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Crema Hidratante</h5>
              <p class="card-text">Nutre profundamente y protege contra resequedad.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/hamamelis.webp" class="img-fluid rounded-start" alt="Hamamelis natural">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Hamamelis</h5>
              <p class="card-text">Calmante natural, ideal para pieles sensibles.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/cremaaclarante.webp" class="img-fluid rounded-start" alt="Crema aclarante">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Crema Aclarante</h5>
              <p class="card-text">Calmante natural, ideal para pieles sensibles.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <h2 class="mt-5 mb-4 text-center">Productos para Rostro</h2>
  <div class="row row-cols-1 row-cols-md-2 g-4">
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/cremabaseneutra.webp" class="img-fluid rounded-start" alt="Crema base neutra">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Crema Base Neutra</h5>
              <p class="card-text">Hidratación ligera, perfecta como base para mezclas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/aguaderosas.webp" class="img-fluid rounded-start" alt="Agua de rosas">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Agua de Rosas</h5>
              <p class="card-text">Refresca y tonifica, ideal para el cuidado facial diario.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/aguamicelar.jpg" class="img-fluid rounded-start" alt="Agua micelar">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Agua Micelar</h5>
              <p class="card-text">Limpieza facial suave que elimina impurezas y maquillaje.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card h-100">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="img/SERUMFACIAL.jpg" class="img-fluid rounded-start" alt="Serum facial">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">Serum Facial</h5>
              <p class="card-text">Tratamiento intensivo para regeneración celular.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
    `,

    servicios: `
<section class="container my-5">
    <h2 class="text-center fw-bold mb-4">Nuestros Servicios</h2>
    <div class="row g-4">
        <div class="col-md-4">
            <div class="card h-100 text-center">
                <img src="img/masaje1.webp" class="card-img-top" alt="Masaje relajante">
                <div class="card-body">
                    <h5 class="card-title">💆♀️ Masaje Relajante</h5>
                    <p class="card-text">Reduce el estrés y mejora tu circulación con aceites esenciales.</p>
                    <p><strong>Duración:</strong> 60 min</p>
                    <p><strong>Precio:</strong> $5.000</p>
                    <button class="btn btn-custom" data-bs-toggle="modal" data-bs-target="#reservaModal">Reservar</button>
                </div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 text-center">
                <img src="img/masaje2.jpg" class="card-img-top" alt="Masaje descontracturante">
                <div class="card-body">
                    <h5 class="card-title">🌿 Masaje Descontracturante</h5>
                    <p class="card-text">Ideal para aliviar dolores musculares y liberar tensiones.</p>
                    <p><strong>Duración:</strong> 50 min</p>
                    <p><strong>Precio:</strong> $6.500</p>
                    <button class="btn btn-custom" data-bs-toggle="modal" data-bs-target="#reservaModal">Reservar</button>
                </div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 text-center">
                <img src="img/masaje3.jpg" class="card-img-top" alt="Facial revitalizante">
                <div class="card-body">
                    <h5 class="card-title">✨ Facial Revitalizante</h5>
                    <p class="card-text">Limpieza profunda y nutrición con productos naturales.</p>
                    <p><strong>Duración:</strong> 45 min</p>
                    <p><strong>Precio:</strong> $4.800</p>
                    <button class="btn btn-custom" data-bs-toggle="modal" data-bs-target="#reservaModal">Reservar</button>
                </div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 text-center">
                <img src="img/masaje4.jpg" class="card-img-top" alt="Masaje con piedras calientes">
                <div class="card-body">
                    <h5 class="card-title">🔥 Masaje con Piedras Calientes</h5>
                    <p class="card-text">La combinación de calor y masaje alivia tensiones profundas.</p>
                    <p><strong>Duración:</strong> 70 min</p>
                    <p><strong>Precio:</strong> $7.200</p>
                    <button class="btn btn-custom" data-bs-toggle="modal" data-bs-target="#reservaModal">Reservar</button>
                </div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 text-center">
                <img src="img/masaje5.jpg" class="card-img-top" alt="Tratamiento corporal exfoliante">
                <div class="card-body">
                    <h5 class="card-title">🌸 Tratamiento Corporal</h5>
                    <p class="card-text">Exfoliación y nutrición que dejan tu piel suave y luminosa.</p>
                    <p><strong>Duración:</strong> 60 min</p>
                    <p><strong>Precio:</strong> $6.000</p>
                    <button class="btn btn-custom" data-bs-toggle="modal" data-bs-target="#reservaModal">Reservar</button>
                </div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 text-center">
                <img src="img/masaje6.jpg" class="card-img-top" alt="Spa completo">
                <div class="card-body">
                    <h5 class="card-title">🧖♀️ Spa Completo</h5>
                    <p class="card-text">Un día de relajación con masajes, faciales y aromaterapia.</p>
                    <p><strong>Duración:</strong> 2 horas</p>
                    <p><strong>Precio:</strong> $12.000</p>
                    <button class="btn btn-custom" data-bs-toggle="modal" data-bs-target="#reservaModal">Reservar</button>
                </div>
            </div>
        </div>
    </div>
</section>

<div class="modal fade" id="reservaModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">Reservar turno</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
                <form>
                    <div class="mb-3">
                        <label class="form-label">Nombre</label>
                        <input type="text" class="form-control">
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Teléfono</label>
                        <input type="tel" class="form-control">
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Servicio</label>
                        <select class="form-select">
                            <option>Masaje relajante</option>
                            <option>Tratamiento facial</option>
                            <option>Spa completo</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-custom w-100">Enviar reserva</button>
                </form>
            </div>
        </div>
    </div>
</div>

<section class="team text-center my-5">
    <h2 class="fw-bold mb-4">Conoce a Nuestr@s Masajistas</h2>
    <div class="row justify-content-center g-4">
        <div class="col-md-4">
            <img src="img/masajista1.webp" alt="Masajista 1">
            <h5>Ana López</h5>
            <p>Especialista en masajes relajantes y aromaterapia.</p>
        </div>
        <div class="col-md-4">
            <img src="img/masajista2.jpg" alt="Masajista 2">
            <h5>Juan Pérez</h5>
            <p>Experto en masajes descontracturantes y reflexología.</p>
        </div>
    </div>
</section>
    `,

    contacto: `
<style>
    .form-control:focus {
      border-color: #f8b0a6cb;
      box-shadow: 0 0 0 0.2rem rgba(248, 176, 166, 0.5);
    }
    .map-container {
      position: relative;
      overflow: hidden;
      border-radius: 15px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .map-container iframe {
      width: 100%;
      height: 350px;
      border: 0;
    }
</style>

<div class="container my-5">
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <div class="card shadow-lg border-0 rounded-4">
          <div class="card-body p-4">
            <h3 class="text-center mb-4">Escríbenos</h3>
            <form>
              <div class="mb-3">
                <label for="nombre" class="form-label">Nombre</label>
                <input type="text" class="form-control" id="nombre" placeholder="Tu nombre">
              </div>
              <div class="mb-3">
                <label for="email" class="form-label">Correo electrónico</label>
                <input type="email" class="form-control" id="email" placeholder="nombre@ejemplo.com">
              </div>
              <div class="mb-3">
                <label for="telefono" class="form-label">Teléfono (opcional)</label>
                <input type="tel" class="form-control" id="telefono" placeholder="+54 9 11 1234 5678">
              </div>
              <div class="mb-3">
                <label for="mensaje" class="form-label">Mensaje</label>
                <textarea class="form-control" id="mensaje" rows="4" placeholder="Escribe tu consulta aquí..."></textarea>
              </div>
              <div class="d-grid">
                <button type="submit" class="btn btn-custom">Enviar mensaje</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
</div>

<section class="text-center my-5">
    <h3>O si prefieres, contáctanos directamente:</h3>
    <p><strong>Teléfono:</strong> +54 9 11 5555 5555</p>
    <p><strong>Email:</strong> contacto@vidasana.com</p>
    <p><strong>Dirección:</strong> Av. Belleza 123, Buenos Aires</p>
</section>

<div class="container my-5">
    <h3 class="text-center mb-4">Encuéntranos aquí</h3>
    <div class="map-container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.7302128846823!2d-58.381559284770334!3d-34.60373848045998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccac9b9c94f27%3A0x18a2eaf8f1d6d4c8!2sObelisco%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000"
        allowfullscreen=""
        loading="lazy">
      </iframe>
    </div>
</div>
    `
};

// Función para cargar vistas
function loadView(viewName) {
    const content = document.getElementById('content');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Remover clase active de todos los enlaces
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Agregar clase active al enlace actual si existe event
    if (typeof event !== 'undefined' && event.target) {
        event.target.classList.add('active');
    }
    
    // Cargar contenido
    if (views[viewName]) {
        content.innerHTML = views[viewName];
    } else {
        content.innerHTML = '<p>La página no existe.</p>';
    }
}

// El contenido inicial ya está en el HTML, no necesitamos cargarlo