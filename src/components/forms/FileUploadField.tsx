import React from 'react';

interface FileUploadFieldProps {
  label: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  accept?: string;
  error?: string;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({ label, name, onChange, accept, error }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-200">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type="file"
      accept={accept}
      onChange={onChange}
      className={`mt-1 block w-full text-sm text-gray-700 dark:text-gray-100 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-slate-700 dark:file:text-indigo-200 ${error ? 'border-red-500' : ''}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${name}-error` : undefined}
    />
    {error && <p className="mt-1 text-xs text-red-600" id={`${name}-error`}>{error}</p>}
  </div>
);

export default FileUploadField;
