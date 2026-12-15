var metric = true, mult = 1.0, eta = "5–8 Business Days";
function get(id) { return document.getElementById(id); }

function calc() {
  var wRaw = parseFloat(get('weight').value) || 1;
  var l = parseFloat(get('dimL').value) || 1;
  var w = parseFloat(get('dimW').value) || 1;
  var h = parseFloat(get('dimH').value) || 1;
  get('wOut').textContent = wRaw;

  var wKg = metric ? wRaw : wRaw / 2.20462;
  var vKg = metric ? (l * w * h) / 5000 : ((l * w * h) / 139) / 2.20462;
  var cKg = Math.max(wKg, vKg);

  var base = (14 + cKg * 2.35) * parseFloat(get('origin').value) * parseFloat(get('dest').value) * mult;
  var fuel = base * 0.12;
  var ext = (get('ins').checked ? base * 0.04 : 0) + (get('frag').checked ? 18 : 0);
  var tot = base + fuel + ext;

  var u = metric ? 'kg' : 'lbs';
  var f = metric ? 1 : 2.20462;
  get('actOut').textContent = (wKg * f).toFixed(1) + ' ' + u;
  get('volOut').textContent = (vKg * f).toFixed(1) + ' ' + u;
  get('chgOut').textContent = (cKg * f).toFixed(1) + ' ' + u;
  get('baseOut').textContent = '$' + base.toFixed(2);
  get('fuelOut').textContent = '$' + fuel.toFixed(2);
  get('extOut').textContent = '$' + ext.toFixed(2);
  get('totalOut').textContent = '$' + tot.toFixed(2);
  get('mPrice').textContent = '$' + tot.toFixed(2);
  get('etaOut').textContent = '● ' + eta;
}

get('btnKg').onclick = function() {
  if (metric) return;
  metric = true;
  get('btnKg').classList.add('active');
  get('btnLbs').classList.remove('active');
  document.querySelectorAll('.uW').forEach(function(e) { e.textContent = 'kg'; });
  document.querySelectorAll('.uD').forEach(function(e) { e.textContent = 'cm'; });
  get('weight').value = Math.max(1, Math.round(get('weight').value / 2.20462));
  ['dimL','dimW','dimH'].forEach(function(id) { get(id).value = Math.max(1, Math.round(get(id).value * 2.54)); });
  calc();
};

get('btnLbs').onclick = function() {
  if (!metric) return;
  metric = false;
  get('btnLbs').classList.add('active');
  get('btnKg').classList.remove('active');
  document.querySelectorAll('.uW').forEach(function(e) { e.textContent = 'lbs'; });
  document.querySelectorAll('.uD').forEach(function(e) { e.textContent = 'in'; });
  get('weight').value = Math.round(get('weight').value * 2.20462);
  ['dimL','dimW','dimH'].forEach(function(id) { get(id).value = Math.max(1, Math.round(get(id).value / 2.54)); });
  calc();
};

document.querySelectorAll('.spd').forEach(function(b) {
  b.onclick = function() {
    document.querySelectorAll('.spd').forEach(function(x) { x.classList.remove('active'); });
    b.classList.add('active');
    mult = parseFloat(b.getAttribute('data-m'));
    eta = b.getAttribute('data-d');
    calc();
  };
});

['weight','dimL','dimW','dimH','origin','dest','ins','frag'].forEach(function(id) {
  get(id).addEventListener('input', calc);
  get(id).addEventListener('change', calc);
});

get('openModal').onclick = function() { get('okMsg').style.display = 'none'; get('modal').classList.add('show'); };
get('closeModal').onclick = function() { get('modal').classList.remove('show'); };
get('sendBtn').onclick = function() {
  if (get('email').value.indexOf('@') === -1) return;
  get('okMsg').style.display = 'block';
  setTimeout(function() { get('modal').classList.remove('show'); }, 1600);
};

calc();
