
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container py-5">

      <section className="bg-primary text-white rounded-4 p-5 mb-5 shadow">
        <h1 className="display-5 fw-bold">
          Bienvenido a UniEventos
        </h1>

        <p className="lead mt-3">
          Descubre conferencias, talleres, seminarios y
          actividades académicas de nuestra universidad.
        </p>

        <Link to="/eventos" className="btn btn-light btn-lg mt-3">
          Explorar eventos
        </Link>
      </section>

      <section className="row text-center g-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h2>📚</h2>
            <h5 className="fw-bold">Conferencias</h5>
            <p className="text-muted">
              Participa en encuentros académicos con especialistas.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h2>💻</h2>
            <h5 className="fw-bold">Talleres</h5>
            <p className="text-muted">
              Desarrolla nuevas habilidades y conocimientos.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h2>🎓</h2>
            <h5 className="fw-bold">Seminarios</h5>
            <p className="text-muted">
              Amplía tus conocimientos mediante actividades académicas.
            </p>
          </div>
        </div>

      </section>

      <div className="text-center mt-5">
        <h3 className="fw-bold">¡Tu próxima experiencia comienza aquí!</h3>
        <p className="text-muted">
          Encuentra actividades y forma parte de nuestra comunidad universitaria.
        </p>
      </div>

    </div>
  );
}

export default Home;
