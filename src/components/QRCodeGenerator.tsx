import { useEffect, useId, useState } from 'react';
import { AlertTriangle, Check, Copy, Download } from 'lucide-react';
import { profile } from '../config/profile.ts';
import { checkPublicUrl, generateQRCodePNG, generateQRCodeSVG, QR_PNG_SIZE } from '../utils/generateQRCode.ts';

const fileBaseName = `QR-${profile.vCardFileName.replace(/\.vcf$/, '')}`;

interface QRCodes {
  url: string;
  svg: string;
}

function downloadFile(href: string, fileName: string) {
  const link = document.createElement('a');
  link.href = href;
  link.download = fileName;
  link.click();
}

const buttonClass =
  'inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40';

export function QRCodeGenerator() {
  const inputId = useId();
  const [input, setInput] = useState<string>(profile.publicUrl);
  const [codes, setCodes] = useState<QRCodes | null>(null);
  const [copied, setCopied] = useState(false);

  const check = checkPublicUrl(input);
  const checkedUrl = check.ok ? check.url : null;

  useEffect(() => {
    if (!checkedUrl) return;
    let cancelled = false;
    generateQRCodeSVG(checkedUrl).then((svg) => {
      if (!cancelled) setCodes({ url: checkedUrl, svg });
    });
    return () => {
      cancelled = true;
    };
  }, [checkedUrl]);

  const current = codes && codes.url === checkedUrl ? codes : null;

  const copyUrl = async () => {
    if (!checkedUrl) return;
    await navigator.clipboard.writeText(checkedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSVG = () => {
    if (!current) return;
    const blobUrl = URL.createObjectURL(new Blob([current.svg], { type: 'image/svg+xml' }));
    downloadFile(blobUrl, `${fileBaseName}.svg`);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  };

  // Le PNG 2048 px est coûteux : il n'est généré qu'au moment du téléchargement.
  const downloadPNG = async () => {
    if (!current) return;
    downloadFile(await generateQRCodePNG(current.url), `${fileBaseName}.png`);
  };

  return (
    <section aria-labelledby="qr-title" className="rounded-3xl border border-escale-line bg-white p-6">
      <h1 id="qr-title" className="text-xl font-bold tracking-tight text-escale-deep">
        QR Code de la carte
      </h1>
      <p className="mt-1 text-sm text-escale-slate">
        Le QR Code encode uniquement l'adresse publique de la carte de visite.
      </p>

      <label htmlFor={inputId} className="mt-6 block text-xs font-semibold tracking-[0.14em] text-escale-slate uppercase">
        URL publique
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id={inputId}
          type="url"
          inputMode="url"
          spellCheck={false}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          aria-invalid={!check.ok}
          aria-describedby={check.ok ? undefined : `${inputId}-error`}
          className="min-h-12 w-full min-w-0 rounded-xl border border-escale-line bg-escale-mist px-3 text-sm text-escale-deep focus:border-escale-green focus:outline-none"
        />
        <button
          type="button"
          onClick={copyUrl}
          disabled={!checkedUrl}
          aria-label="Copier l'URL publique"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-escale-line text-escale-green transition-colors duration-200 hover:bg-escale-mist disabled:opacity-40"
        >
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </button>
      </div>
      <p role="status" className="sr-only">
        {copied ? 'URL copiée' : ''}
      </p>

      {!check.ok && (
        <p id={`${inputId}-error`} className="mt-3 flex items-start gap-2 text-sm text-red-700">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {check.reason}
        </p>
      )}

      <div className="mt-6 flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-escale-line bg-white">
        {current ? (
          <img
            src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(current.svg)}`}
            alt={`QR Code vers ${current.url}`}
            className="h-full w-full"
          />
        ) : (
          <p className="px-6 text-center text-sm text-escale-slate">Aperçu indisponible</p>
        )}
      </div>

      {current && (
        <p className="mt-3 text-center text-xs break-all text-escale-slate">
          URL encodée : <span className="font-medium text-escale-deep">{current.url}</span>
        </p>
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={downloadSVG}
          disabled={!current}
          className={`${buttonClass} bg-escale-green text-white hover:bg-escale-deep`}
        >
          <Download size={16} aria-hidden="true" />
          SVG
        </button>
        <button
          type="button"
          onClick={downloadPNG}
          disabled={!current}
          className={`${buttonClass} border border-escale-green text-escale-green hover:bg-escale-mist`}
        >
          <Download size={16} aria-hidden="true" />
          PNG {QR_PNG_SIZE} px
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-escale-slate">
        SVG (vectoriel) recommandé pour l'impression. Conserver la marge blanche autour du code.
      </p>
    </section>
  );
}
