import { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function QrCameraScanner({ onDecode }) {
  const onDecodeRef = useRef(onDecode);

  useEffect(() => {
    onDecodeRef.current = onDecode;
  }, [onDecode]);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      'ticket-qr-reader',
      {
        fps: 10,
        qrbox: { width: 240, height: 240 },
        rememberLastUsedCamera: true,
      },
      false
    );

    let handled = false;

    scanner.render(
      (decodedText) => {
        if (handled) return;
        handled = true;
        scanner.clear().catch(() => {});
        onDecodeRef.current(decodedText);
      },
      () => {
        // Ignore repeated "no QR found" frame messages.
      }
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, []);

  return <div id="ticket-qr-reader" />;
}