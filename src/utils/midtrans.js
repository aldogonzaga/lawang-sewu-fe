let snapLoadPromise = null;
let loadedScriptKey = '';

/**
 * Dynamically loads Midtrans Snap JS for either Sandbox or Production.
 */
export function loadMidtransSnap(clientKey, isProduction = false) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('Midtrans Snap hanya dapat dijalankan di browser.'));
  }

  const trimmedKey = (clientKey || '').trim();
  if (!trimmedKey) {
    return Promise.reject(new Error('Client Key Midtrans belum dikonfigurasi.'));
  }

  const scriptUrl = isProduction
    ? 'https://app.midtrans.com/snap/snap.js'
    : 'https://app.sandbox.midtrans.com/snap/snap.js';
  const targetKey = `${scriptUrl}|${trimmedKey}`;

  if (window.snap && loadedScriptKey === targetKey) {
    return Promise.resolve(window.snap);
  }

  if (snapLoadPromise && loadedScriptKey === targetKey) {
    return snapLoadPromise;
  }

  const existing = document.querySelector('script[data-midtrans-snap="true"]');
  if (existing && loadedScriptKey !== targetKey) {
    existing.remove();
    if (window.snap) {
      try {
        delete window.snap;
      } catch {
        window.snap = undefined;
      }
    }
  }

  loadedScriptKey = targetKey;
  snapLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    script.setAttribute('data-client-key', trimmedKey);
    script.setAttribute('data-midtrans-snap', 'true');

    script.onload = () => {
      if (window.snap) {
        resolve(window.snap);
      } else {
        snapLoadPromise = null;
        reject(new Error('Midtrans Snap gagal diinisialisasi.'));
      }
    };

    script.onerror = () => {
      snapLoadPromise = null;
      loadedScriptKey = '';
      script.remove();
      reject(new Error('Gagal memuat skrip pembayaran Midtrans Snap.'));
    };

    document.body.appendChild(script);
  });

  return snapLoadPromise;
}
