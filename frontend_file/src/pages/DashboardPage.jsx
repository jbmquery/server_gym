import React from "react";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-5">
        <div className="space-y-1 flex flex-col">
          <h1 className="text-3xl font-bold">Resumen - GYM Gitness</h1>
          <p className="opacity-70">Resumen del gimnasio hoy</p>
        </div>

        <div className="flex gap-2 justify-between">
          <button className="btn btn-primary">+ Nuevo miembro</button>
          <button className="btn btn-secondary">Registrar venta</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats shadow w-full">

        <div className="stat">
          <div className="stat-title">Clientes activos</div>
          <div className="stat-value text-primary">124</div>
          <div className="stat-desc">+6 este mes</div>
        </div>

        <div className="stat">
          <div className="stat-title">Ingresos hoy</div>
          <div className="stat-value">S/. 350</div>
          <div className="stat-desc">↑ 12% vs ayer</div>
        </div>

        <div className="stat">
          <div className="stat-title">Membresías por vencer</div>
          <div className="stat-value text-warning">8</div>
          <div className="stat-desc">en los próximos 3 días</div>
        </div>

        <div className="stat">
          <div className="stat-title">Nuevos miembros</div>
          <div className="stat-value text-success">15</div>
          <div className="stat-desc">este mes</div>
        </div>

      </div>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

        {/* INGRESOS */}
        <div className="card bg-base-100 shadow md:col-span-2 lg:col-span-3">
          <div className="card-body">
            <h2 className="card-title">Ingresos últimos 7 días</h2>
            <div className="h-48 flex items-center justify-center opacity-50">
              (Aquí irá tu gráfico)
            </div>
          </div>
        </div>

        {/* ACCIONES RAPIDAS */}
        <div className="card bg-base-100 shadow md:col-span-1 lg:col-span-1">
          <div className="card-body">
            <h2 className="card-title">Acciones rápidas</h2>
            <div className="flex flex-col gap-2">
              <button className="btn btn-primary btn-block">
                Lista de Miembros
              </button>
              <button className="btn btn-outline btn-block">
                Lista de personal
              </button>
              <button className="btn btn-outline btn-block">
                Inventario
              </button>
              <button className="btn btn-outline btn-block">
                Crear Plan
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* SECOND GRID */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* ULTIMOS PAGOS */}
        <div className="card bg-base-100 shadow">
          <div className="card-body">

            <h2 className="card-title">Últimos pagos</h2>

            <div className="overflow-x-auto">
              <table className="table">

                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Monto</th>
                    <th>Fecha</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Juan Perez</td>
                    <td>$30</td>
                    <td>Hoy</td>
                  </tr>

                  <tr>
                    <td>Maria Lopez</td>
                    <td>$50</td>
                    <td>Hoy</td>
                  </tr>

                  <tr>
                    <td>Carlos Ruiz</td>
                    <td>$30</td>
                    <td>Ayer</td>
                  </tr>
                </tbody>

              </table>
            </div>

          </div>
        </div>

        {/* MEMBRESIAS POR VENCER */}
        <div className="card bg-base-100 shadow">
          <div className="card-body">

            <h2 className="card-title">Membresías por vencer</h2>

            <div className="overflow-x-auto">
              <table className="table">

                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Vence</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Pedro Torres</td>
                    <td>
                      <span className="badge badge-warning">
                        Mañana
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Ana Diaz</td>
                    <td>
                      <span className="badge badge-error">
                        Hoy
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Luis Gomez</td>
                    <td>
                      <span className="badge">
                        3 días
                      </span>
                    </td>
                  </tr>
                </tbody>

              </table>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
