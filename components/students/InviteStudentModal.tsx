"use client";

import { useState } from "react";
import { generateInviteCode } from "../../services/coachService";
import { AxiosInstance } from "axios";
import { Loader2, Copy, Check } from "lucide-react";

interface InviteStudentModalProps {
  axiosAuth: AxiosInstance;
}

export const InviteStudentModal = ({ axiosAuth }: InviteStudentModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inviteCode, setInviteCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleOpen = async () => {
    setIsOpen(true);
    setLoading(true);
    setInviteCode(null);
    setCopied(false);
    
    try {
      const code = await generateInviteCode(axiosAuth);
      // Mapea la respuesta a tu DTO esperado si es un objeto, ej: code.inviteCode
      setInviteCode(typeof code === 'string' ? code : (code as any).code || JSON.stringify(code));
    } catch (error) {
      console.error(error);
      setInviteCode("Error generating code");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (inviteCode) {
      await navigator.clipboard.writeText(inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
      >
        Invitar Alumno
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Código de Invitación</h2>
            
            <div className="min-h-[100px] flex items-center justify-center">
              {loading ? (
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              ) : (
                <div className="text-center w-full">
                  <p className="text-3xl font-mono font-bold tracking-widest text-gray-800 mb-6 py-2 bg-gray-100 rounded">
                    {inviteCode}
                  </p>
                  
                  <button
                    onClick={handleCopy}
                    disabled={!inviteCode || inviteCode.includes("Error")}
                    className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copiar al portapapeles</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 w-full text-gray-500 hover:text-gray-700 font-medium py-2 transition-colors test-sm"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  );
};
