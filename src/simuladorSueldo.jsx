import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function SimuladorSueldo() {
  // Inicializacion de estados
  const [bruto, setBruto] = useState('');
  const [cargas, setCargas] = useState('');
  const [afp, setAfp] = useState('');
  const [salud, setSalud] = useState('');
  const [liquido, setLiquido] = useState(null);

  // bloqueo signos y letras para campos numericos
  const bloquearTeclasEntero = (e) => {
    if (['e', 'E', '+', '-', '.', ','].includes(e.key)) {
      e.preventDefault();
    }
  };

  // aca dejo el punto por si la afp tiene decimal
  const bloquearTeclasDecimal = (e) => {
    if (['e', 'E', '+', '-'].includes(e.key)) {
      e.preventDefault();
    }
  };

  const validarEntrada = (valor, setter) => {
    if (valor === '' || Number(valor) >= 0) {
      setter(valor);
    }
  };

  const calcularSueldo = () => {
    // Conversion de tipos de datos y prevencion de errores logicos
    const numBruto = Math.max(0, parseFloat(bruto) || 0);
    const numCargas = Math.max(0, parseInt(cargas) || 0);
    const numAfp = Math.max(0, parseFloat(afp) || 0);
    const numSalud = Math.max(0, parseFloat(salud) || 0);

    const resultado = numBruto - (numBruto * (numAfp / 100)) - numSalud + (numCargas * 10000);
    setLiquido(resultado);
  };

  const obtenerClaseAlerta = (valor) => {
    if (valor > 1500000) return 'alert alert-secondary mt-3 mb-0'; 
    if (valor >= 750000 && valor <= 1500000) return 'alert alert-warning mt-3 mb-0'; 
    return 'alert alert-danger mt-3 mb-0'; 
  };
  
  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <div className="card shadow">
        <div className="card-header bg-dark text-white">
          <h3 className="mb-0 text-center">Simulador de Sueldo</h3>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label fw-bold">Sueldo Bruto:</label>
            <input 
              type="number" 
              min="0" 
              className="form-control" 
              value={bruto} 
              onKeyDown={bloquearTeclasEntero}
              onChange={(e) => validarEntrada(e.target.value, setBruto)} 
              placeholder="Ej: 800000"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Cargas Familiares (Entero):</label>
            <input 
              type="number" 
              min="0" 
              className="form-control" 
              value={cargas} 
              onKeyDown={bloquearTeclasEntero}
              onChange={(e) => validarEntrada(e.target.value, setCargas)} 
              placeholder="Ej: 2"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Porcentaje AFP (%):</label>
            <input 
              type="number" 
              min="0" 
              className="form-control" 
              value={afp} 
              onKeyDown={bloquearTeclasDecimal}
              onChange={(e) => validarEntrada(e.target.value, setAfp)} 
              placeholder="Ej: 11.4"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Salud (Monto):</label>
            <input 
              type="number" 
              min="0" 
              className="form-control" 
              value={salud} 
              onKeyDown={bloquearTeclasEntero}
              onChange={(e) => validarEntrada(e.target.value, setSalud)} 
              placeholder="Ej: 50000"
            />
          </div>

          <button className="btn btn-primary w-100 fw-bold" onClick={calcularSueldo}>
            Calcular Liquido
          </button>
          {liquido !== null && (
            <div className={obtenerClaseAlerta(liquido)}>
              <h4 className="text-center mb-0">Liquido Estimado: ${liquido.toFixed(0)}</h4>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}