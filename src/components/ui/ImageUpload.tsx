import { useState } from "react";
import type { ChangeEvent } from "react";
import { Upload } from "lucide-react";

export function ImageUpload({ onUpload }: { onUpload: (base64: string) => void }) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
      onUpload(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-8 hover:bg-gray-50 transition-colors bg-tertiary">
      <label className="cursor-pointer flex flex-col items-center w-full">
        {preview ? (
          <img src={preview} alt="Preview" className="h-40 object-contain mb-4 rounded-lg shadow-sm" />
        ) : (
          <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-6 h-6 text-primary" />
          </div>
        )}
        <span className="text-sm font-medium text-secondary">Click to upload an image</span>
        <span className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 5MB</span>
        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      </label>
    </div>
  );
}
