(function(){
  const form = document.getElementById('formRegistro');
  if(!form) return;

  const nombre = document.getElementById('nombreCompleto');
  const usuario = document.getElementById('usuario');
  const email = document.getElementById('email');
  const pass = document.getElementById('password');
  const pass2 = document.getElementById('password2');
  const fechaNac = document.getElementById('fechaNac');
  const btnLimpiar = document.getElementById('btnLimpiar');

  const emailRegex = /^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/;
  const passRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,18}$/;

  const setEstado = (input, ok) => {
    if(!input) return;
    input.classList.remove('is-valid','is-invalid');
    input.classList.add(ok ? 'is-valid' : 'is-invalid');
  };

  const calcularEdad = (fecha) => {
    if(!fecha) return 0;
    const hoy = new Date();
    const nac = new Date(fecha);
    let edad = hoy.getFullYear() - nac.getFullYear();
    const m = hoy.getMonth() - nac.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) {
      edad--;
    }
    return edad;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valido = true;

    if(!nombre.value.trim()){ setEstado(nombre,false); valido=false; } else setEstado(nombre,true);
    if(!usuario.value.trim()){ setEstado(usuario,false); valido=false; } else setEstado(usuario,true);
    if(!emailRegex.test(email.value)){ setEstado(email,false); valido=false; } else setEstado(email,true);
    if(!passRegex.test(pass.value)){ setEstado(pass,false); valido=false; } else setEstado(pass,true);
    if(pass2.value !== pass.value || !pass2.value){ setEstado(pass2,false); valido=false; } else setEstado(pass2,true);
    if(calcularEdad(fechaNac.value) < 13){ setEstado(fechaNac,false); valido=false; } else setEstado(fechaNac,true);

    if(valido){
      const ok = document.createElement('div');
      ok.className = 'alert alert-success mt-3';
      ok.textContent = '¡Registro enviado correctamente! (demo)';
      form.appendChild(ok);
      setTimeout(() => ok.remove(), 4000);
      form.reset();
      [nombre, usuario, email, pass, pass2, fechaNac].forEach(i => i.classList.remove('is-valid','is-invalid'));
    }
  });

  btnLimpiar?.addEventListener('click', () => {
    form.reset();
    [nombre, usuario, email, pass, pass2, fechaNac].forEach(i => i.classList.remove('is-valid','is-invalid'));
  });
})();