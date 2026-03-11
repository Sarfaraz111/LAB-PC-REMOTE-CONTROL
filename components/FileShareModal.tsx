import React, { useState, useCallback } from 'react';
import CloseIcon from './icons/CloseIcon';
import UploadIcon from './icons/UploadIcon';

interface FileShareModalProps {
  onClose: () => void;
  onSendFile: (file: File, onProgress: (progress: number) => void, onComplete: (success: boolean) => void) => void;
}

const FileShareModal: React.FC<FileShareModalProps> = ({ onClose, onSendFile }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleProgress = useCallback((p: number) => {
    setProgress(p);
  }, []);

  const handleComplete = useCallback((success: boolean) => {
    setIsSending(false);
    if (success) {
      setIsSuccess(true);
      setTimeout(onClose, 2000); // Close after 2 seconds on success
    } else {
      setIsError(true);
    }
  }, [onClose]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (file) {
      setIsSending(true);
      setProgress(0);
      setIsSuccess(false);
      setIsError(false);
      onSendFile(file, handleProgress, handleComplete);
    }
  }, [file, onSendFile, handleProgress, handleComplete]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setIsSuccess(false);
      setIsError(false);
      setProgress(0);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-slate-800/80 backdrop-blur-xl text-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-lg animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">File Sharing</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <CloseIcon className="w-6 h-6"/>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <label 
                htmlFor="file-upload" 
                className={`relative flex flex-col items-center justify-center w-full h-48 border-2 ${isError ? 'border-red-500' : 'border-slate-600'} border-dashed rounded-lg cursor-pointer bg-slate-900/50 hover:bg-slate-900/80 transition-colors`}
            >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadIcon className="w-10 h-10 mb-3 text-slate-400"/>
                    <p className="mb-2 text-sm text-slate-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-slate-500">Any file type up to 500MB</p>
                </div>
                <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} disabled={isSending} />
            </label>
            {file && (
                <div className="text-center bg-slate-700/50 p-3 rounded-lg">
                    <p className="font-semibold text-slate-200">{file.name}</p>
                    <p className="text-sm text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    {isSending && (
                        <div className="mt-2 w-full bg-slate-700 rounded-full h-2.5">
                            <div className="bg-brand-blue h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                    )}
                    {isSuccess && <p className="text-green-400 mt-2">File sent successfully!</p>}
                    {isError && <p className="text-red-400 mt-2">File sending failed.</p>}
                </div>
            )}
          </div>
          <div className="mt-8 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSending}
              className="px-4 py-2 bg-slate-600 text-slate-200 font-semibold rounded-lg hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!file || isSending}
              className="px-6 py-2 bg-brand-blue text-white font-semibold rounded-lg shadow-md hover:bg-brand-blue/90 transition disabled:bg-slate-500 disabled:cursor-not-allowed"
            >
              {isSending ? 'Sending...' : 'Send File'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FileShareModal;
