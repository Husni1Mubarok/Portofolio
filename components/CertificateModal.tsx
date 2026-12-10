"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { CertificateItem } from "@/data/portfolio";

export default function CertificateModal({ certificate, isLight, onClose }: {
  certificate: CertificateItem | null;
  isLight: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKeyDown); };
  }, [certificate, onClose]);

  return <AnimatePresence>{certificate && (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-8">
      <motion.div role="dialog" aria-modal="true" aria-labelledby="certificate-title" onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }}
        className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border shadow-2xl ${isLight ? "border-blue-200 bg-[#f8fbff] text-slate-900" : "border-white/15 bg-[#0d192b] text-slate-100"}`}>
        <button type="button" onClick={onClose} aria-label="Close certificate details"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-slate-950/75 text-white transition hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"><X size={19} /></button>
        <div className="bg-slate-950/90 p-4 sm:p-6"><img src={certificate.image} alt={certificate.title} className="mx-auto max-h-[50vh] w-full object-contain" /></div>
        <div className="space-y-4 p-6 sm:p-8">
          <p className="font-mono text-xs text-blue-400">{certificate.issuer} · {certificate.date}</p>
          <h2 id="certificate-title" className="font-display text-2xl font-bold sm:text-3xl">{certificate.title}</h2>
          <p className={`leading-relaxed ${isLight ? "text-slate-600" : "text-slate-300"}`}>
            {certificate.description ?? `Sertifikat ${certificate.title} yang diterbitkan oleh ${certificate.issuer}.`}
          </p>
          {certificate.credentialId && <p className="break-all font-mono text-xs opacity-70">Nomor sertifikat: {certificate.credentialId}</p>}
          <div className="flex flex-wrap gap-2">{certificate.skills.map(skill => <span key={skill} className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-400">{skill}</span>)}</div>
          <a href={certificate.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-blue-400 hover:underline">{certificate.verifyUrl.endsWith(".pdf") ? "Lihat sertifikat PDF" : certificate.verifyUrl.endsWith(".png") ? "Lihat gambar sertifikat" : "Verifikasi sertifikat"}<ArrowUpRight size={16} /></a>
        </div>
      </motion.div>
    </motion.div>
  )}</AnimatePresence>;
}
