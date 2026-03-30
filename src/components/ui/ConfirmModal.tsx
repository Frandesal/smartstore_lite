export function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDanger = false,
  onConfirm,
  onCancel,
}: {
  isOpen: boolean;
  title: string;
  message: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  isDanger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onCancel}
      />
      
      {/* Modal Dialog */}
      <div className="relative bg-surface-container-lowest w-full max-w-sm rounded-[2rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200 border border-outline-variant/20">
        <h3 className="font-headline font-black text-xl text-on-surface mb-3">{title}</h3>
        <div className="text-sm font-medium text-on-surface-variant mb-8 whitespace-pre-wrap leading-relaxed">
          {message}
        </div>
        
        <div className="flex items-center justify-end gap-3 font-headline text-sm font-bold tracking-wide uppercase">
          <button 
            onClick={onCancel}
            className="px-6 py-3 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button 
            onClick={onConfirm}
            className={`px-6 py-3 rounded-xl shadow-lg transition-all cursor-pointer ${
              isDanger 
                ? "bg-error text-white shadow-error/20 hover:bg-error/90 hover:scale-[0.98]" 
                : "bg-primary text-white shadow-primary/20 hover:bg-primary/90 hover:scale-[0.98]"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
